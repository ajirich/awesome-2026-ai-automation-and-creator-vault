/* Creator Micro-Tools embed widget. Usage:
<script src="https://ajirich.github.io/awesome-2026-ai-automation-and-creator-vault/tools/embed.js" data-tool="video-editing-agency-retainer-pricing-calculator" data-height="900" async></script>
Free to embed with attribution. Calculator runs in the visitor's browser. */
(function(){
var s=document.currentScript;if(!s)return;
var tool=(s.getAttribute('data-tool')||'').replace(/[^a-z0-9-]/gi,'');
var h=parseInt(s.getAttribute('data-height')||'900',10)||900;
var base='https://ajirich.github.io/awesome-2026-ai-automation-and-creator-vault/tools/';
var src=tool?base+tool+'.html?embed=1&utm_source=embed_widget&utm_medium=embed&utm_campaign=s1_embed_widget&utm_content=embed_iframe'
           :base+'?embed=1&utm_source=embed_widget&utm_medium=embed&utm_campaign=s1_embed_widget&utm_content=embed_iframe';
var wrap=document.createElement('div');
var f=document.createElement('iframe');
f.src=src;f.width='100%';f.height=h;f.loading='lazy';
f.setAttribute('title','Creator Micro-Tools free calculator');
f.style.cssText='border:1px solid #d9e2ec;border-radius:12px;max-width:860px';
var p=document.createElement('p');
p.style.cssText='font:14px system-ui,sans-serif;margin:8px 0';
p.innerHTML='Free calculator by <a href="'+base+'?utm_source=embed_widget&utm_medium=embed&utm_campaign=s1_embed_attribution&utm_content=attribution_link" target="_blank" rel="noopener">Creator Micro-Tools</a> — no signup, runs in your browser.';
wrap.appendChild(f);wrap.appendChild(p);
s.parentNode.insertBefore(wrap,s.nextSibling);
})();
