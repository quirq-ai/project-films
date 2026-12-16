// Runs inside a browser: opens every copy in a frame, as a real page load, and writes down the
// page the browser built from it: every box in order, with its attributes and its text. Attributes
// are sorted by name, as the standard's own parser tests do: their order has no meaning.
export async function trees(first, count, lanes, at = "/copy/") {
  const write = (n, d) => {
    const pad = "  ".repeat(d);
    if (n.nodeType === 1) {
      const ns = n.namespaceURI === "http://www.w3.org/1999/xhtml" ? "" : n.namespaceURI + " ";
      let s = pad + "<" + ns + n.localName + [...n.attributes].map((a) => " " + a.name + "=" + JSON.stringify(a.value)).sort().join("") + ">\n";
      for (const c of n.childNodes) s += write(c, d + 1);
      if (n.content) { s += pad + "  content\n"; for (const c of n.content.childNodes) s += write(c, d + 2); }
      return s;
    }
    if (n.nodeType === 3) return pad + JSON.stringify(n.data) + "\n";
    if (n.nodeType === 10) return pad + "<!DOCTYPE " + [n.name, n.publicId, n.systemId].join("|") + ">\n";
    return pad + "#" + n.nodeType + " " + (n.target || "") + JSON.stringify(n.data) + "\n";
  };
  const out = new Array(count);
  let next = 0;
  const lane = async () => {
    const f = document.createElement("iframe");
    f.style.cssText = "width:800px;height:500px";
    document.body.append(f);
    for (let i = next++; i < count; i = next++) {
      const late = await new Promise((ok) => {
        const t = setTimeout(() => ok(true), 5000);
        f.onload = () => { clearTimeout(t); ok(false); };
        f.contentWindow.location.replace(at + (first + i));
      });
      const d = f.contentDocument;
      out[i] = { late, tree: [...d.childNodes].map((c) => write(c, 0)).join(""), set: d.characterSet, type: d.contentType, whole: !!(d.documentElement && d.head && d.body), seen: d.body ? d.body.innerText.trim().length : 0 };
    }
    f.remove();
  };
  await Promise.all(Array.from({ length: lanes }, lane));
  return out;
}
