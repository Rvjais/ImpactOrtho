// Dr. Ratnakar Rao K - Joint Replacement Surgeon Landing Page - Interactive Features

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded',function(){initAll();});

// Initialize All Functions
function initAll(){
initSmoothScrolling();
initMobileMenu();
initConditionsAccordion();
initProceduresTabs();
initFAQAccordion();
initBackToTop();
initScrollAnimations();
initVideoOptimization();
initAnalyticsTracking();
console.log('Joint Replacement Surgeon Landing Page loaded successfully!');
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling(){
document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
anchor.addEventListener('click',function(e){
const href=this.getAttribute('href');
if(href==='#'||href==='#contact-form')return;
e.preventDefault();
const target=document.querySelector(href);
if(target){
const headerOffset=80;
const elementPosition=target.getBoundingClientRect().top;
const offsetPosition=elementPosition+window.pageYOffset-headerOffset;
window.scrollTo({top:offsetPosition,behavior:'smooth'});
// Close mobile menu if open
const nav=document.querySelector('.nav');
if(nav&&nav.classList.contains('active')){
nav.classList.remove('active');
}
}
});
});
}

// Mobile Menu Toggle
function initMobileMenu(){
const menuToggle=document.querySelector('.mobile-menu-toggle');
const nav=document.querySelector('.nav');
if(menuToggle&&nav){
menuToggle.addEventListener('click',function(){
nav.classList.toggle('active');
const icon=this.querySelector('i');
if(icon){
icon.classList.toggle('fa-bars');
icon.classList.toggle('fa-times');
}
});
// Close menu when clicking outside
document.addEventListener('click',function(e){
if(!nav.contains(e.target)&&!menuToggle.contains(e.target)){
nav.classList.remove('active');
const icon=menuToggle.querySelector('i');
if(icon){
icon.classList.remove('fa-times');
icon.classList.add('fa-bars');
}
}
});
}
}

// Conditions Accordion
function initConditionsAccordion(){
const categoryHeaders=document.querySelectorAll('.category-header');
categoryHeaders.forEach(header=>{
header.addEventListener('click',function(){
const category=this.parentElement;
const isActive=category.classList.contains('active');
// Close all other categories
document.querySelectorAll('.condition-category').forEach(cat=>{
cat.classList.remove('active');
});
// Toggle current category
if(!isActive){
category.classList.add('active');
}
});
});
// Open first category by default
if(categoryHeaders.length>0){
categoryHeaders[0].parentElement.classList.add('active');
}
}

// Procedures Tabs
function initProceduresTabs(){
const tabButtons=document.querySelectorAll('.tab-btn');
const tabContents=document.querySelectorAll('.tab-content');
tabButtons.forEach(button=>{
button.addEventListener('click',function(){
const targetTab=this.getAttribute('data-tab');
// Remove active class from all buttons and contents
tabButtons.forEach(btn=>btn.classList.remove('active'));
tabContents.forEach(content=>content.classList.remove('active'));
// Add active class to clicked button and corresponding content
this.classList.add('active');
const targetContent=document.getElementById(targetTab);
if(targetContent){
targetContent.classList.add('active');
}
});
});
}

// FAQ Accordion
function initFAQAccordion(){
const faqQuestions=document.querySelectorAll('.faq-question');
faqQuestions.forEach(question=>{
question.addEventListener('click',function(){
const faqItem=this.parentElement;
const isActive=faqItem.classList.contains('active');
// Toggle current item
faqItem.classList.toggle('active');
// Optional: Close other FAQs when opening one (uncomment if needed)
// if(!isActive){
// document.querySelectorAll('.faq-item').forEach(item=>{
// if(item!==faqItem){
// item.classList.remove('active');
// }
// });
// }
});
});
}

// Back to Top Button
function initBackToTop(){
// Create back to top button
const backToTopBtn=document.createElement('button');
backToTopBtn.className='back-to-top';
backToTopBtn.innerHTML='<i class="fas fa-arrow-up"></i>';
backToTopBtn.setAttribute('aria-label','Back to top');
document.body.appendChild(backToTopBtn);

// Show/hide based on scroll position
window.addEventListener('scroll',function(){
if(window.pageYOffset>300){
backToTopBtn.classList.add('show');
}else{
backToTopBtn.classList.remove('show');
}
});

// Scroll to top on click
backToTopBtn.addEventListener('click',function(){
window.scrollTo({top:0,behavior:'smooth'});
});
}

// Scroll Animations
function initScrollAnimations(){
const observerOptions={
threshold:0.1,
rootMargin:'0px 0px -50px 0px'
};

const observer=new IntersectionObserver((entries)=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.classList.add('fade-in-up');
observer.unobserve(entry.target);
}
});
},observerOptions);

// Observe elements for animation
const animateElements=document.querySelectorAll('.expertise-card,.procedure-card,.testimonial-card,.theme-card,.stat-card,.service-phase,.benefit-item');
animateElements.forEach(el=>{
observer.observe(el);
});
}

// Video Optimization - Lazy load videos
function initVideoOptimization(){
const videoIframes=document.querySelectorAll('iframe[src*="youtube"]');
videoIframes.forEach(iframe=>{
// Add loading="lazy" if not present
if(!iframe.hasAttribute('loading')){
iframe.setAttribute('loading','lazy');
}

// Optimize for performance
iframe.setAttribute('allow','accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
iframe.setAttribute('allowfullscreen','');
});
}

// Analytics Tracking (placeholder - replace with actual analytics code)
function initAnalyticsTracking(){
// Track phone clicks
document.querySelectorAll('a[href^="tel:"]').forEach(link=>{
link.addEventListener('click',function(){
console.log('Phone clicked:',this.href);
// Add Google Analytics or other tracking here
// gtag('event', 'phone_click', {'phone_number': this.href});
});
});

// Track email clicks
document.querySelectorAll('a[href^="mailto:"]').forEach(link=>{
link.addEventListener('click',function(){
console.log('Email clicked:',this.href);
// Add tracking here
});
});

// Track button clicks
document.querySelectorAll('.btn').forEach(button=>{
button.addEventListener('click',function(){
const btnText=this.textContent.trim();
console.log('Button clicked:',btnText);
// Add tracking here
});
});

// Track external links
document.querySelectorAll('a[target="_blank"]').forEach(link=>{
link.addEventListener('click',function(){
console.log('External link clicked:',this.href);
// Add tracking here
});
});

// Track scroll depth
let maxScroll=0;
window.addEventListener('scroll',debounce(function(){
const scrollPercent=(window.scrollY+window.innerHeight)/document.documentElement.scrollHeight*100;
if(scrollPercent>maxScroll){
maxScroll=Math.floor(scrollPercent);
if(maxScroll>=25&&maxScroll<30){
console.log('Scrolled 25%');
}else if(maxScroll>=50&&maxScroll<55){
console.log('Scrolled 50%');
}else if(maxScroll>=75&&maxScroll<80){
console.log('Scrolled 75%');
}else if(maxScroll>=90){
console.log('Scrolled 90%');
}
}
},500));
}

// Utility Functions

// Debounce function for performance
function debounce(func,wait){
let timeout;
return function executedFunction(...args){
const later=()=>{
clearTimeout(timeout);
func(...args);
};
clearTimeout(timeout);
timeout=setTimeout(later,wait);
};
}

// Handle window resize
let resizeTimer;
window.addEventListener('resize',function(){
clearTimeout(resizeTimer);
resizeTimer=setTimeout(function(){
// Re-initialize mobile menu if needed
const nav=document.querySelector('.nav');
if(window.innerWidth>768&&nav){
nav.classList.remove('active');
const menuToggle=document.querySelector('.mobile-menu-toggle');
if(menuToggle){
const icon=menuToggle.querySelector('i');
if(icon){
icon.classList.remove('fa-times');
icon.classList.add('fa-bars');
}
}
}
},250);
});

// Highlight current section in navigation
function highlightNavigation(){
const sections=document.querySelectorAll('section[id]');
const navLinks=document.querySelectorAll('.nav a[href^="#"]');

window.addEventListener('scroll',function(){
let current='';
sections.forEach(section=>{
const sectionTop=section.offsetTop;
const sectionHeight=section.clientHeight;
if(pageYOffset>=(sectionTop-100)){
current=section.getAttribute('id');
}
});

navLinks.forEach(link=>{
link.classList.remove('active');
if(link.getAttribute('href')==='#'+current){
link.classList.add('active');
}
});
});
}
highlightNavigation();

// Form submission handling (if contact form is added later)
function initContactForm(){
const contactForms=document.querySelectorAll('form[id*="contact"]');
contactForms.forEach(form=>{
form.addEventListener('submit',function(e){
e.preventDefault();
console.log('Form submitted');
// Add form submission logic here
// Send data to backend, show success message, etc.
});
});
}

// Add active class to clicked testimonial cards for emphasis
const testimonialCards=document.querySelectorAll('.testimonial-card');
testimonialCards.forEach(card=>{
card.addEventListener('click',function(){
this.style.transform='scale(1.02)';
setTimeout(()=>{
this.style.transform='';
},300);
});
});

// Lazy load images
function lazyLoadImages(){
const images=document.querySelectorAll('img[loading="lazy"]');
if('IntersectionObserver'in window){
const imageObserver=new IntersectionObserver((entries,observer)=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
const img=entry.target;
if(img.dataset.src){
img.src=img.dataset.src;
img.removeAttribute('data-src');
}
observer.unobserve(img);
}
});
});
images.forEach(img=>imageObserver.observe(img));
}
}
lazyLoadImages();

// Add hover effects to cards
function initCardHoverEffects(){
const cards=document.querySelectorAll('.expertise-card,.procedure-card,.contact-card,.service-phase');
cards.forEach(card=>{
card.addEventListener('mouseenter',function(){
this.style.transition='all 0.3s ease';
});
});
}
initCardHoverEffects();

// Console welcome message
console.log('%cDr. Ratnakar Rao K - Joint Replacement Surgeon in India','color:#0066cc;font-size:20px;font-weight:bold;');
console.log('%cLeading expert in robotic-assisted joint replacement surgery at Apollo Hospitals Hyderabad','color:#00a8e8;font-size:14px;');
console.log('%c23+ Years Experience | 25,000+ Surgeries | 98% Patient Satisfaction','color:#333;font-size:12px;');
console.log('%cCall +91 95534 51000 to book your consultation','color:#0066cc;font-size:14px;font-weight:bold;');
