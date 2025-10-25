const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', ()=>{
    navMenu.classList.toggle('active');

    const icon = hamburger.querySelector('i');
    if(navMenu.classList.contains('active')){
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
        document.body.style.overflow = 'hidden';
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        document.body.style.overflow = 'auto';
    }
    
});

// close mobile menu when clicking
navLinks.forEach(link => {
    link.addEventListener('click', ()=>{
        navMenu.classList.remove('active');
        const icon = hamburger.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        document.body.style.overflow = 'auto';
    });
});

// hire me btn
const hireMeBtn = document.querySelector('.btn-contact');
if(hireMeBtn){
    hireMeBtn.addEventListener('click',function(e){
        e.preventDefault();

        const contactSection = document.querySelector('#contact');
        if(contactSection){
            const offsetTop = contactSection.offsetTop - 70;

            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
}

// header-btn
const downloadCVBtn = document.querySelector('.header-btn:last-child');

if(downloadCVBtn){
    downloadCVBtn.addEventListener('click', function(e){
        e.preventDefault();

        console.log("Download CV button clicked!")

        const link = document.createElement('a');
        link.href = './assets/Aisha-CV.pdf';
        link.download = 'Aisha-CV.pdf';
        link.target = '-blank';

        link.setAttribute('download', 'Aisha-CV.pdf');
        link.style.display = 'none';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        link.onerror = function(){
            alert('CV file not found! please contact me at aishaijaz@email.com')
        }
    })
}

// 
