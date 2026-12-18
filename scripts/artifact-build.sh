#!/bin/sh
# Preview build for the Claude artifact host (relative paths, no "_" folders).
rm -rf out && ARTIFACT=1 npx next build >/dev/null && node scripts/artifact-fix.mjs >/dev/null && python3 - <<'PY'
import os,re
for d,_,fs in os.walk('out'):
    for f in fs:
        if f.endswith(('.html','.js','.txt')):
            p=os.path.join(d,f); s=open(p).read(); t=re.sub(r'(["\'(])/media/', r'\1media/', s)
            if s!=t: open(p,'w').write(t)
PY
