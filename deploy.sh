npm run build

cd dist
git init
git checkout -b gh-pages
git add -A
git commit -m "Deploy to GitHub Pages"
git push -f https://github.com/keving259/react-task-example.git gh-pages

cd ..