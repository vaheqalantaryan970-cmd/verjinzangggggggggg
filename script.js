let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

// Ֆունկցիա՝ կոճակներով թերթելու համար (Next/Prev)
function changeSlide(direction) {
    updateSlider(currentSlide + direction);
}

// Ֆունկցիա՝ կետիկներին սեղմելիս համապատասխան նկարին անցնելու համար
function currentDot(index) {
    updateSlider(index);
}

// Հիմնական ֆունկցիան, որը փոխում է նկարներն ու կետիկները
function updateSlider(index) {
    // Հեռացնում ենք ակտիվ կարգավիճակը հին նկարից և կետիկից
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');

    currentSlide = index;

    // Եթե անցնում ենք վերջին նկարից, գնում ենք առաջինին
    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }
    // Եթե առաջինից հետ ենք գնում, անցնում ենք ամենավերջինին
    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    // Ավելացնում ենք ակտիվ կարգավիճակը նոր նկարին և կետիկին
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}