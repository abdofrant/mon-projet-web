

//  1. SMOOTH NAV BAR  SCROLL 
document.querySelectorAll('nav a').forEach(link => {
    link.onclick = function(e) {
        e.preventDefault();  //kat7yed lkhasiya l3adiya dyall link l3adi bach hna nt7kmo fih 
        
       
        let targetId = this.getAttribute('href'); // katjib lvalue dyall atribute smitha href kyana f link 
        let targetSection = document.querySelector(targetId); //hadi katched biha secction li brekti 3liha 
        
        if (targetSection) {
            window.scrollTo({
                top: targetSection.offsetTop - 80, // 80px dyall nav bar bach iji l3bar hwa hadak 
                behavior: "smooth"
            });
        }
    };
});
/*
 */


//  2. REDIRECTION 
// Khdemtha hiya t haz m3aha lma3loumat dial ltomobil li khtar lkliyane o ddihom lsafiha lkhra 
function openBooking(name, price) {
    window.location.href = "reservation.html?car=" + encodeURIComponent(name) + "&price=" + price;
     //encodeURIComponent(name) hadi katbdel l espace b %20 bach lien maykhserch 
}



// 3. LOGIQUE PAGE RESERVATION 
window.onload = function() {

    let params = new URLSearchParams(window.location.search); //katched dak  lien o katakhod mn mn 3alama ? tall lkher 
    let car = params.get('car');
    let price = params.get('price');
    let display = document.getElementById('carSelected');

    display.innerHTML = car + " - " + price + " DH / Jour"; //hna kanketbo f dik lblasa li 3endha id smito carSelected
    

// 4.Confirmation Form
    let form = document.getElementById('finalForm');
    if (form) {
        form.onsubmit = function(e) {
            e.preventDefault(); //kanm3o lpage maderch refresh fch nbrko ela submit bach ykhrj mssg alert
            let name = document.getElementById('clientName').value;
            alert("Merci " + name + " !Elite Drive va vous contacter pour votre " + car);
            window.location.href = "index.html";
        };
    }
};

  // 6.Gestion scroll back to top
    const backBtn = document.getElementById('backTop');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backBtn.classList.add('show'); //le toggllle d'une class appele show
        } else {
            backBtn.classList.remove('show');
        }
    });
    backBtn.addEventListener('click', () => {
        window.scrollTo({ 
            top: 0, 
            behavior: 'smooth'
         });
    });
