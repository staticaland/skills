-- Plays a CodeTour file (.tours/*.tour) in Neovim.
--
--   nvim -c 'luafile /path/to/play.lua'                    first tour in ./.tours
--   nvim -c 'let g:tour="setup"' -c 'luafile …'            ./.tours/setup.tour
--   nvim -c 'let g:tour="docs/a.tour"' -c 'luafile …'      a tour file by path
--
-- Step files resolve against the folder that holds .tours/, or the working
-- directory when the tour lives elsewhere. Tab / Shift-Tab move between
-- steps, q ends the tour. Each step dims everything but its lines and shows
-- its description in a floating markdown card.

local api = vim.api
local ns = api.nvim_create_namespace("tour")

local function tour_path()
  local name = vim.g.tour
  if name and (name:find("/") or name:match("%.tour$")) then
    return vim.fn.fnamemodify(name, ":p")
  end
  if name then
    return vim.fn.getcwd() .. "/.tours/" .. name .. ".tour"
  end
  return vim.fn.glob(vim.fn.getcwd() .. "/.tours/*.tour", false, true)[1]
end

local path = tour_path()
local ok, tour = pcall(function()
  return vim.json.decode(table.concat(vim.fn.readfile(path), "\n"))
end)
if not ok or type(tour) ~= "table" or type(tour.steps) ~= "table" or #tour.steps == 0 then
  vim.notify("Can't play tour " .. tostring(path) .. ": " .. tostring(tour), vim.log.levels.ERROR)
  return
end

local tour_dir = vim.fn.fnamemodify(path, ":h")
local root = vim.fn.fnamemodify(tour_dir, ":t") == ".tours" and vim.fn.fnamemodify(tour_dir, ":h")
  or vim.fn.getcwd()

api.nvim_set_hl(0, "TourDim", { link = "NonText", default = true })
api.nvim_set_hl(0, "TourFocus", { link = "CursorLine", default = true })
api.nvim_set_hl(0, "TourMark", { link = "DiagnosticInfo", default = true })

local state = { i = 0, card = nil, code_win = api.nvim_get_current_win() }

local function close_card()
  if state.card and api.nvim_win_is_valid(state.card) then
    api.nvim_win_close(state.card, true)
  end
  state.card = nil
end

local function clear_marks()
  for _, b in ipairs(api.nvim_list_bufs()) do
    api.nvim_buf_clear_namespace(b, ns, 0, -1)
  end
end

-- CodeTour lines are 1-based; a selection wins over a bare line.
local function range(step, last)
  local s = step.selection
  local a = s and s.start.line or step.line or 1
  local b = s and s["end"].line or a
  return math.max(1, math.min(a, last)), math.max(1, math.min(b, last))
end

local function open_card(step)
  local win = state.code_win
  local width = math.max(40, math.min(64, math.floor(api.nvim_win_get_width(win) * 0.42)))
  local lines = vim.tbl_map(function(l)
    return " " .. l
  end, vim.split(step.description or "", "\n"))

  local buf = api.nvim_create_buf(false, true)
  api.nvim_buf_set_lines(buf, 0, -1, false, lines)
  vim.bo[buf].filetype = "markdown"
  vim.bo[buf].modifiable = false

  local card = api.nvim_open_win(buf, false, {
    relative = "win",
    win = win,
    anchor = "NE",
    row = 1,
    col = api.nvim_win_get_width(win) - 1,
    width = width,
    height = 1,
    border = "rounded",
    style = "minimal",
    focusable = false,
    zindex = 60,
    title = { { " " .. (step.title or tour.title or "") .. " ", "TourMark" } },
    title_pos = "left",
    footer = {
      { string.format(" %d/%d ", state.i, #tour.steps), "TourMark" },
      { " Tab next · S-Tab back · q quit ", "Comment" },
    },
    footer_pos = "right",
  })
  local wo = vim.wo[card]
  wo.wrap, wo.linebreak, wo.breakindent, wo.conceallevel = true, true, true, 2
  wo.winhighlight = "FloatBorder:TourMark"
  local h = api.nvim_win_text_height(card, {}).all
  api.nvim_win_set_config(card, { height = math.max(1, math.min(h, api.nvim_win_get_height(win) - 4)) })
  state.card = card
end

local function show(i)
  state.i = math.max(1, math.min(i, #tour.steps))
  local step = tour.steps[state.i]
  close_card()
  clear_marks()

  if not api.nvim_win_is_valid(state.code_win) then
    state.code_win = api.nvim_get_current_win()
  end
  api.nvim_set_current_win(state.code_win)

  -- A step without a file is a plain note over whatever is open.
  if step.file then
    vim.cmd("silent! view " .. vim.fn.fnameescape(root .. "/" .. step.file))
    local buf = api.nvim_get_current_buf()
    local last = api.nvim_buf_line_count(buf)
    local a, b = range(step, last)

    -- Dim everything outside the step's lines.
    if a > 1 then
      api.nvim_buf_set_extmark(buf, ns, 0, 0, { end_row = a - 1, hl_group = "TourDim", priority = 20000 })
    end
    if b < last then
      api.nvim_buf_set_extmark(buf, ns, b, 0, { end_row = last, hl_group = "TourDim", priority = 20000 })
    end
    for l = a, b do
      api.nvim_buf_set_extmark(buf, ns, l - 1, 0, {
        line_hl_group = "TourFocus",
        sign_text = "▎",
        sign_hl_group = "TourMark",
      })
    end

    local wo = vim.wo[state.code_win]
    wo.number, wo.relativenumber, wo.signcolumn, wo.cursorline = true, false, "yes", false
    vim.fn.winrestview({ topline = math.max(1, a - 3), lnum = a, col = 0 })
  end
  open_card(step)
end

local keys = { "<Tab>", "<S-Tab>", "q" }

local function stop()
  close_card()
  clear_marks()
  for _, k in ipairs(keys) do
    pcall(vim.keymap.del, "n", k)
  end
  pcall(api.nvim_del_augroup_by_name, "tour")
end

vim.keymap.set("n", "<Tab>", function()
  show(state.i + 1)
end, { desc = "Tour: next step" })
vim.keymap.set("n", "<S-Tab>", function()
  show(state.i - 1)
end, { desc = "Tour: previous step" })
vim.keymap.set("n", "q", stop, { desc = "Tour: quit" })

local group = api.nvim_create_augroup("tour", { clear = true })
api.nvim_create_autocmd("VimResized", {
  group = group,
  callback = function()
    show(state.i)
  end,
})

show(1)
