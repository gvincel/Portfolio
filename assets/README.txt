ASSETS FOLDER — Replace placeholders with your real files:

images/
  about.jpg         → Your profile photo for the About section
  hero.jpg          → Your photo for the Hero section
  project1.jpg      → Screenshot of E-Commerce project
  project2.jpg      → Screenshot of FitTrack UI project
  project3.jpg      → Screenshot of Library System project
  project4.jpg      → Screenshot of Portfolio project
  project5.jpg      → Screenshot of Grade Portal project
  project6.jpg      → Screenshot of Campus Event concept
  gallery/          → Add your gallery photos here (personal, school, org, community)

certificates/
  deans-list.pdf    → Your Dean's List certificate PDF
  google-it.pdf     → Google IT Support certificate
  (add more PDFs for each certificate card)

resume/
  resume.pdf        → Your updated resume PDF

HOW TO ADD PHOTOS TO THE HTML:
1. In index.html, find <i class="fas fa-user hero-photo-placeholder">
2. Replace with: <img src="assets/images/hero.jpg" alt="Alex Rivera" />

3. For gallery items, replace:
   <div class="gallery-placeholder-img">...</div>
   with: <img src="assets/images/gallery/your-photo.jpg" alt="Description" class="gallery-img" />
