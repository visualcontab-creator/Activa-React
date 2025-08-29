import { useMutation, useQueryClient } from '@tanstack/react-query';
import { login as loginApi } from '../../services/apiAuth';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

export function useLogin() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { mutate: login, isLoading } = useMutation({
    mutationFn: ({ email, password }) => loginApi({ email, password }),
    onSuccess: (user) => {
      queryClient.setQueryData(['user'], user.user);
      const rol = user.user.user_metadata.rol;
      const status = user.user.user_metadata.status;
      console.log('rol '+ rol + ' status '+status);
      if (rol  !== 'cliente' && status === 'Activo'){
        navigate('/dashboard', { replace: true });
      } else {
        toast.error('El correo electrónico no corresponde a un usuario o no esta habilitado');
      }
     
    },
    onError: (err) => {
      console.log('ERROR', err);
      toast.error('El correo electrónico o la contraseña proporcionados son incorrectos');
    },
  });

  return { login, isLoading };
}
