#!/usr/bin/env ruby
# Build with the standard library on macOS and GitHub's Ubuntu runner.
require "cgi"
require "erb"
require "fileutils"
require "json"
require "yaml"

def h(value)
  CGI.escapeHTML(value.to_s)
end

Dir.chdir(File.expand_path("..", __dir__))
market = JSON.parse(File.read(".claude-plugin/marketplace.json"))
repo = "#{market.fetch("owner").fetch("name")}/skills"
github = "https://github.com/#{repo}"
plugins = market.fetch("plugins").sort_by { |entry| entry.fetch("name") }
categories = { "writing" => "Writing", "dev" => "Development", "ai" => "AI", "other" => "Other" }

skills = plugins.flat_map do |plugin|
  root = plugin.fetch("source").delete_prefix("./")
  manifest = JSON.parse(File.read("#{root}/.claude-plugin/plugin.json"))
  plugin["description"] = manifest.fetch("description")
  paths = Dir["#{root}/skills/*/SKILL.md"]
  plugin["count"] = paths.size
  paths.map do |path|
    header = File.read(path)[/\A---\r?\n(.*?)^---\s*$/m, 1] or abort "Missing frontmatter in #{path}"
    data = YAML.safe_load(header)
    # The CLI uses the directory slug even when the display name has spaces.
    { slug: File.basename(File.dirname(path)), name: data.fetch("name"),
      description: data.fetch("description").strip, plugin: plugin, path: path }
  end
end.sort_by { |skill| skill[:slug] }

# Only show an example while its skill is in the marketplace.
examples = {
  "writing-revision" => "Make this draft easier to skim.",
  "grill-me" => "Find the gaps in my plan.",
  "polish-ui" => "Review the spacing on this page.",
  "create-pr" => "Open a pull request for my changes.",
  "anki-flashcards" => "Turn my notes into flashcards."
}.select { |slug, _| skills.any? { |skill| skill[:slug] == slug } }

FileUtils.mkdir_p("_site")
FileUtils.cp(Dir["site/*.{css,js,svg}"], "_site")
File.write("_site/index.html", ERB.new(File.read("site/index.html.erb")).result(binding))
puts "Built #{skills.size} skills from #{plugins.size} plugins in _site/"
