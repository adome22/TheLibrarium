import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { stackClientApp } from '../stack.js';

function OAuthCallbackPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const handleCallback = async () => {
      try {
        // This processes the ?code=...&state=... from the URL
        await stackClientApp.callOAuthCallback();
        // On success, redirect to your main app page
        navigate('/dashboard'); 
      } catch (error) {
        console.error('OAuth callback failed:', error);
        // Redirect to sign-in page on error
        navigate('/sign-in?error=auth_failed');
      }
    };

    handleCallback();
  }, [navigate]); // Dependency array includes navigate

  // Show a loading spinner while processing
  return <div>Completing sign-in...</div>;
}

export default OAuthCallbackPage;