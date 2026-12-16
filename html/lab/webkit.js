// Opens one page in the system WebKit, with no window and no stored data, and runs one script in it.
ObjC.import("WebKit"); ObjC.import("AppKit");
function run([url, js]) {
  $.NSApplication.sharedApplication.setActivationPolicy(2);
  const conf = $.WKWebViewConfiguration.alloc.init;
  conf.websiteDataStore = $.WKWebsiteDataStore.nonPersistentDataStore;
  conf.userContentController.addUserScript($.WKUserScript.alloc.initWithSourceInjectionTimeForMainFrameOnly(js, 1, true));
  const view = $.WKWebView.alloc.initWithFrameConfiguration($.NSMakeRect(0, 0, 800, 520), conf);
  const u = $.NSURL.URLWithString(url);
  if (url.startsWith("file:")) view.loadFileURLAllowingReadAccessToURL(u, u);
  else view.loadRequest($.NSURLRequest.requestWithURL(u));
  const end = Date.now() + 600000;
  while (Date.now() < end) $.NSRunLoop.currentRunLoop.runUntilDate($.NSDate.dateWithTimeIntervalSinceNow(0.05));
}
