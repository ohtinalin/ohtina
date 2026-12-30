---
---
/* 不用改。GitHub Pages 會自動把 img/ 裡所有檔案列在這裡 */
window.IMG_FILES = [{% for f in site.static_files %}{% if f.path contains '/img/' %}{{ f.path | jsonify }},{% endif %}{% endfor %}];
