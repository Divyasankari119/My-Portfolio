//otp generator and validator

document.addEventListener('DOMContentLoaded', () => {
    const generateBtn=document.getElementById('generateBtn');
    const validateBtn=document.getElementById('validateBtn');
    const otpInput=document.getElementById('otp');
    const message=document.getElementById('message');
    
    const successModal=new bootstrap.Modal(document.getElementById('successModal') );



    generateBtn.addEventListener('click',()=>{
        const otp=Math.floor(100000+Math.random()*900000);
            localStorage.setItem('generatedOtp',otp);

            message.innerHTML=
            `<span class="text-success">OTP Generated: ${otp}</span>`;
    }
    );
    validateBtn.addEventListener('click',()=>{
        const enteredOtp=otpInput.value;
        const storedOtp=localStorage.getItem('generatedOtp');
        if(!enteredOtp){
            message.innerHTML=`<span class="text-danger">Please enter the OTP.</span>`;
            return;
        }

        if(enteredOtp===storedOtp){
            message.innerHTML=`<span class="text-success">OTP is valid!</span>`;
            successModal.show();
        }else{
            message.innerHTML=`<span class="text-danger">Invalid OTP. Please try again.</span>`;
        }
    });
});

    