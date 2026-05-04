#!/bin/bash

# Git push script for resume feature
cd /workspaces/internship-match

echo "==== Adding all changes ===="
git add -A

echo ""
echo "==== Committing changes ===="
git commit -m "feat: Add resume upload and ATS analysis feature

- Create ResumeUpload component with drag-and-drop PDF upload
- Add ATSAnalysis component with score visualization and breakdown
- Add ResumeParsing component to display parsed resume data
- Create resumeAnalyzer.js with parseResume and analyzeATS functions
- Add Resume page (/resume route)
- Update Navbar with Resume navigation link
- Implement ATS scoring algorithm based on keywords, experience, education
- Add personalized recommendations for resume improvement"

echo ""
echo "==== Pushing to origin main ===="
git push origin main

echo ""
echo "==== Push complete ===="
