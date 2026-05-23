const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const submitButton = document.querySelector("button[type='submit']"); 
const togglePassword = document.getElementById('togglePassword');
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

let attemptCount = 0;
let isLocked = false;

togglePassword.addEventListener('click', function() {
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        togglePassword.classList.replace('fa-eye', 'fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        togglePassword.classList.replace('fa-eye-slash', 'fa-eye');
    }
});
emailInput.addEventListener("input", function(){
    if (emailInput.value === '') {
        emailError.textContent = 'Email boş ola bilməz!';
        emailInput.classList.add('error-input');
        emailInput.classList.remove('success-input');
    } else if (!emailInput.value.includes('@') || !emailInput.value.includes('.')) {
        emailError.textContent = 'Düzgün email formatı daxil edin!';
        emailInput.classList.add('error-input');
        emailInput.classList.remove('success-input');
    } else {
        emailError.textContent = '';
        emailInput.classList.remove('error-input');
        emailInput.classList.add('success-input');
    }
});

passwordInput.addEventListener("input", function(){
    if (passwordInput.value === '') {
        passwordError.textContent = 'Şifrə boş ola bilməz!';
        passwordInput.classList.add('error-input');
        passwordInput.classList.remove('success-input');
    } else if (passwordInput.value.length < 8) {
        passwordError.textContent = 'Şifrə ən az 8 xarakter olmalıdır!';
        passwordInput.classList.add('error-input');
        passwordInput.classList.remove('success-input');
    } else if (passwordInput.value.length > 16) {
        passwordError.textContent = 'Şifrə ən çox 16 xarakter ola bilər!';
        passwordInput.classList.add('error-input');
        passwordInput.classList.remove('success-input');
    } else if (passwordInput.value !== passwordInput.value.toLowerCase()) {
        passwordError.textContent = 'Şifrədə böyük hərf olmamalıdır!';
        passwordInput.classList.add('error-input');
        passwordInput.classList.remove('success-input');
    } else {
        passwordError.textContent = '';
        passwordInput.classList.remove('error-input');
        passwordInput.classList.add('success-input');
    }
});

submitButton.addEventListener('click', function(e) {
    e.preventDefault();

    if (isLocked) {
        emailError.textContent = 'Çox sayda cəhd! 30 saniyə gözləyin.';
        return;
    }

    let isValid = true;

    if (emailInput.value === '') {
        emailError.textContent = 'Email boş ola bilməz!';
        emailInput.classList.add('error-input');
        isValid = false;
    } else if (!emailInput.value.includes('@') || !emailInput.value.includes('.')) {
        emailError.textContent = 'Düzgün email formatı daxil edin!';
        emailInput.classList.add('error-input');
        isValid = false;
    } else {
        emailError.textContent = '';
        emailInput.classList.remove('error-input');
    }

    if (passwordInput.value === '') {
        passwordError.textContent = 'Şifrə boş ola bilməz!';
        passwordInput.classList.add('error-input');
        isValid = false;
    } else if (passwordInput.value.length < 8) {
        passwordError.textContent = 'Şifrə ən az 8 xarakter olmalıdır!';
        passwordInput.classList.add('error-input');
        isValid = false;
    } else if (passwordInput.value.length > 16) {
        passwordError.textContent = 'Şifrə ən çox 16 xarakter ola bilər!';
        passwordInput.classList.add('error-input');
        isValid = false;
    } else if (passwordInput.value !== passwordInput.value.toLowerCase()) {
        passwordError.textContent = 'Şifrədə böyük hərf olmamalıdır!';
        passwordInput.classList.add('error-input');
        isValid = false;
    } else {
        passwordError.textContent = '';
        passwordInput.classList.remove('error-input');
    }

    if (!isValid) {
        attemptCount++;
        if (attemptCount >= 3) {
            isLocked = true;
            emailError.textContent = 'Çox sayda cəhd! 30 saniyə gözləyin.';
            setTimeout(function() {
                isLocked = false;
                attemptCount = 0;
                emailError.textContent = '';
            }, 30000);
        }
        
    }
    if (isValid) {
    submitButton.textContent = 'Giriş edilir...';
    submitButton.disabled = true;


   setTimeout(function() {
        submitButton.textContent = 'Sign in';
        submitButton.disabled = false;
        
        const successMessage = document.getElementById('successMessage');
        successMessage.textContent = '✅ Uğurla daxil oldunuz!';
        successMessage.style.display = 'block';
    }, 2000);
}
});