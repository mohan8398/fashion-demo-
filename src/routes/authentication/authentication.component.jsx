import SignUpForm from '../../components/sign-up-form/sign-up-form.component';
import SignInForm from '../../components/sign-in-form/sign-in-form.component';
const brandLogo = '/lotus-logo.svg';

import {
  AuthenticationContainer,
  AuthBanner,
  AuthFormsWrap,
} from './authentication.styles';

const Authentication = () => {
  return (
    <AuthenticationContainer>
      <AuthBanner>
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: '#ffffff',
            padding: '3px',
            margin: '0 auto 16px',
            boxShadow: '0 6px 20px rgba(224, 18, 125, 0.25), 0 0 0 2px #C5922A',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <img
            src={brandLogo}
            alt='Lotus Logo'
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
          />
        </div>
        <div className='gold-divider' style={{ marginBottom: '14px' }}><span>✦</span></div>
        <h2>Welcome to Shri Mahalakshmi Silks</h2>
        <p>Sign in or create your account to unlock exclusive heritage saree collections</p>
      </AuthBanner>
      <AuthFormsWrap>
        <SignInForm />
        <SignUpForm />
      </AuthFormsWrap>
    </AuthenticationContainer>
  );
};

export default Authentication;
