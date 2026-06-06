import emptyStates from '@/assets/images/logo.jpg';
import { useAuth } from '@/hooks/AuthContext';

export function HomePage() {
  const { signOut } = useAuth();

  return (
    <div className="relative bg-white min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-6xl font-bold text-gray-950 tracking-tight">
        ¡Hola mundo!
      </h1>

      <br />
      <img src={emptyStates} alt="" className="" />
      <br />
      <button
        onClick={() => void signOut()}
        className="absolute top-5 right-8 text-gray-300 hover:text-gray-500 transition-colors text-xs"
        aria-label="Cerrar sesión"
      >
        Cerrar sesión
      </button>
    </div>
  );
}
