// geo.js

async function checkCountry() {
    try {
        
        const response = await axios.get('https://ipinfo.io?token=9473f46e9baeed');
        const country = response.data.country;

       
        const wppLink = document.getElementById('wpp-link');
        const whatsappText = document.querySelector('.wpp-text');
        const emailTab = document.getElementById('email-tab');

        console.log('Country:', country);

        
        if (country !== 'BR') {
            console.log('Updating for non-Brazil visitors');
            wppLink.href = 'https://wa.me/5549988862954'; 
            wppLink.textContent = '(49) 9 9161-2478'; 
            whatsappText.innerHTML = 'WhatsApp: <a id="wpp-link" href="https://wa.me/5549988862954"> +55 (49) 98886-2954</a>'; 
            emailTab.style.display = 'none'; 
        } else {
            console.log('Updating for Brazil visitors');
            wppLink.href = 'https://wa.me/554999992055';
            wppLink.textContent = '(49) 9 9999-2055';
            whatsappText.innerHTML = 'WhatsApp: <a id="wpp-link" href="https://wa.me/554999992055">(49) 9 9999-2055</a>'; 
            emailTab.style.display = 'block';
        }

        
        console.log('wppLink:', wppLink);
        console.log('whatsappText:', whatsappText);
        console.log('emailTab:', emailTab);

    } catch (error) {
        
        console.error('Error fetching country information:', error);
    }
}


window.addEventListener('load', checkCountry);
