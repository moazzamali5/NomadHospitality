// Firebase Authentication for Login
import { auth } from './firebase-config.js';
import { 
    signInWithEmailAndPassword, 
    createUserWithEmailAndPassword,
    signInWithPopup,
    GoogleAuthProvider,
    sendPasswordResetEmail,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";

document.addEventListener('DOMContentLoaded', function() {
    const emailLoginBtn = document.getElementById('emailLoginBtn');
    const emailFormContainer = document.getElementById('emailFormContainer');
    const emailAuthForm = document.getElementById('emailAuthForm');
    const authSubmitBtn = document.getElementById('authSubmitBtn');
    const toggleSignup = document.getElementById('toggleSignup');
    const googleLoginBtn = document.getElementById('googleLogin');
    const forgotPasswordLink = document.getElementById('forgotPassword');
    const authMessage = document.getElementById('authMessage');
    
    let isSignUpMode = false;

    // Toggle email form visibility
    if (emailLoginBtn) {
        emailLoginBtn.addEventListener('click', function() {
            emailFormContainer.style.display = emailFormContainer.style.display === 'none' ? 'block' : 'none';
        });
    }

    // Toggle between sign up and login
    if (toggleSignup) {
        toggleSignup.addEventListener('click', function(e) {
            e.preventDefault();
            isSignUpMode = !isSignUpMode;
            
            if (isSignUpMode) {
                toggleSignup.textContent = 'Log In';
                authSubmitBtn.textContent = 'Sign Up';
                emailFormContainer.style.display = 'block';
            } else {
                toggleSignup.textContent = 'Sign Up';
                authSubmitBtn.textContent = 'Log In';
            }
        });
    }

    // Google Sign In
    if (googleLoginBtn) {
        googleLoginBtn.addEventListener('click', async function() {
            const provider = new GoogleAuthProvider();
            
            try {
                const result = await signInWithPopup(auth, provider);
                showMessage('Successfully signed in!', 'success');
                
                // Redirect after successful login
                setTimeout(() => {
                    const returnUrl = sessionStorage.getItem('returnUrl') || 'index.html';
                    window.location.href = returnUrl;
                }, 1000);
            } catch (error) {
                console.error('Google sign in error:', error);
                showMessage(getErrorMessage(error.code), 'error');
            }
        });
    }

    // Email/Password Authentication
    if (emailAuthForm) {
        emailAuthForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const email = document.getElementById('authEmail').value.trim();
            const password = document.getElementById('authPassword').value.trim();

            if (!email || !password) {
                showMessage('Please fill in all fields.', 'error');
                return;
            }

            try {
                if (isSignUpMode) {
                    // Sign up
                    await createUserWithEmailAndPassword(auth, email, password);
                    showMessage('Account created successfully!', 'success');
                } else {
                    // Sign in
                    await signInWithEmailAndPassword(auth, email, password);
                    showMessage('Successfully signed in!', 'success');
                }

                // Redirect after successful authentication
                setTimeout(() => {
                    const returnUrl = sessionStorage.getItem('returnUrl') || 'index.html';
                    window.location.href = returnUrl;
                }, 1000);
            } catch (error) {
                console.error('Authentication error:', error);
                showMessage(getErrorMessage(error.code), 'error');
            }
        });
    }

    // Forgot Password
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', async function(e) {
            e.preventDefault();
            
            const email = document.getElementById('authEmail').value.trim();
            
            if (!email) {
                showMessage('Please enter your email address first.', 'error');
                return;
            }

            try {
                await sendPasswordResetEmail(auth, email);
                showMessage('Password reset email sent! Check your inbox.', 'success');
            } catch (error) {
                console.error('Password reset error:', error);
                showMessage(getErrorMessage(error.code), 'error');
            }
        });
    }

    // Monitor auth state
    onAuthStateChanged(auth, (user) => {
        if (user) {
            // User is signed in
            console.log('User signed in:', user.email);
        } else {
            // User is signed out
            console.log('User signed out');
        }
    });

    // Helper function to show messages
    function showMessage(message, type) {
        if (authMessage) {
            authMessage.textContent = message;
            authMessage.className = `auth-message ${type}`;
            authMessage.style.display = 'block';

            // Hide message after 5 seconds
            setTimeout(() => {
                authMessage.style.display = 'none';
            }, 5000);
        }
    }

    // Helper function to get user-friendly error messages
    function getErrorMessage(errorCode) {
        const errorMessages = {
            'auth/email-already-in-use': 'This email is already registered.',
            'auth/invalid-email': 'Invalid email address.',
            'auth/operation-not-allowed': 'This sign-in method is not enabled.',
            'auth/weak-password': 'Password should be at least 6 characters.',
            'auth/user-disabled': 'This account has been disabled.',
            'auth/user-not-found': 'No account found with this email.',
            'auth/wrong-password': 'Incorrect password.',
            'auth/too-many-requests': 'Too many failed attempts. Please try again later.',
            'auth/network-request-failed': 'Network error. Please check your connection.',
            'auth/popup-closed-by-user': 'Sign-in popup was closed.',
            'auth/cancelled-popup-request': 'Only one popup request is allowed at a time.'
        };

        return errorMessages[errorCode] || 'An error occurred. Please try again.';
    }
});

