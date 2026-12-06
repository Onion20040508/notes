// GoatCounter page-view counting, run next to Umami (Quartz's own analytics setting allows only one
// provider, and Umami uses it). postbuild.py adds this script to every page with data-persist, so it
// runs once per visit; page changes without a reload are counted on Quartz's "nav" event.
// Same logic as Quartz's built-in GoatCounter support. Dashboard: https://onion-notes.goatcounter.com
(function () {
  var endpoint = "https://onion-notes.goatcounter.com/count"
  window.goatcounter = { no_onload: true }
  var s = document.createElement("script")
  s.src = "https://gc.zgo.at/count.js"
  s.async = true
  s.setAttribute("data-goatcounter", endpoint)
  var last = null
  function count() {
    // a page counts once per arrival: Quartz's first "nav" event can come after the initial count
    if (location.pathname === last) return
    last = location.pathname
    window.goatcounter.count({ path: location.pathname })
  }
  s.onload = function () {
    window.goatcounter.endpoint = endpoint
    count()
    document.addEventListener("nav", count)
  }
  document.head.appendChild(s)
})()
