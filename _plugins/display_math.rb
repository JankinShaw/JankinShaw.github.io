require "kramdown"
require "kramdown/converter/math_engine/mathjax"

module BlogDisplayMath
  def call(converter, element, options)
    return super unless element.options[:category] == :span

    # Kramdown treats $$ inside a paragraph as a span. Give MathJax display
    # delimiters while keeping the generated HTML valid inside that paragraph.
    math = "\\[#{converter.escape_html(element.value)}\\]"
    return math if element.attr.empty?

    converter.format_as_span_html("span", element.attr, math)
  end
end

Kramdown::Converter::MathEngine::Mathjax.singleton_class.prepend(BlogDisplayMath)
