@echo off
echo Minification Menage Aide...
call npx --yes clean-css-cli -o style.min.css style.css
call npx --yes terser script.js -o script.min.js -c -m
echo Termine — style.min.css et script.min.js mis a jour.
