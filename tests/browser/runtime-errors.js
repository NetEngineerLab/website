"use strict";

// Chrome reports Content-Security-Policy-Report-Only violations as console errors.
// Those messages do not block scripts, frames, or rendering. AdSense/reCAPTCHA also
// emits Google's own report-only frame-ancestors policy when it frames www.google.com.
// Keep failing on real first-party JavaScript, page, and enforcing CSP errors.
function isReportOnlyCspMessage(text){
  return /report-only Content Security Policy/i.test(String(text||""));
}

function recordConsoleError(message,errors,format=text=>text){
  if(message.type()!=="error")return;
  const text=message.text();
  if(isReportOnlyCspMessage(text))return;
  errors.push(format(text));
}

module.exports={isReportOnlyCspMessage,recordConsoleError};
