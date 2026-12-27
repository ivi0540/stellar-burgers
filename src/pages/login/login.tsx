import { selectUser, selectUserError } from '@selectors';
import { loginUser } from '@slices';
import { LoginUI } from '@ui-pages';
import { type SyntheticEvent, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { useDispatch, useSelector } from '../../services/store';

import type { TLoginData } from '@api';

export const Login = (): React.JSX.Element => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const user = useSelector(selectUser);
  const error = useSelector(selectUserError);

  const from = (location.state as { from?: Location } | null)?.from?.pathname ?? '/';

  useEffect(() => {
    if (user) {
      void navigate(from, { replace: true });
    }
  }, [user, navigate, from]);

  const handleSubmit = (e: SyntheticEvent): void => {
    e.preventDefault();
    const data: TLoginData = { email, password };
    void dispatch(loginUser(data));
  };

  return (
    <LoginUI
      errorText={error ?? ''}
      email={email}
      setEmail={setEmail}
      password={password}
      setPassword={setPassword}
      handleSubmit={handleSubmit}
    />
  );
};
