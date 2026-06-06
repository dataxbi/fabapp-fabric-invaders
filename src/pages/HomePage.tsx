import { GameCanvas } from '@/components/GameCanvas';
import { useAuth } from '@/hooks/AuthContext';

export function HomePage() {
  const { signOut } = useAuth();

  return (
    <div className="relative bg-black w-screen h-screen overflow-hidden">
      <div className="w-full h-full">
        <GameCanvas />
      </div>
      <button
        onClick={() => void signOut()}
        className="absolute top-3 right-4 text-gray-700 hover:text-gray-400 transition-colors text-xs z-50"
        aria-label="Cerrar sesión"
      >
        Cerrar sesión
      </button>
    </div>
  );
}

