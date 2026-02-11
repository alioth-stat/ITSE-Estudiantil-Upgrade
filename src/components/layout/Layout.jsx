import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import DecorativeX from '../ui/DecorativeX';
import PixelBlast from '../ui/PixelBlast';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-white">
      {/* PixelBlast Background */}
      <div className="fixed inset-0 z-0">
        <PixelBlast
          variant="square"
          pixelSize={3}
          color="#D1D5DB"
          patternScale={2}
          patternDensity={0.8}
          pixelSizeJitter={0}
          enableRipples={true}
          rippleSpeed={0.4}
          rippleThickness={0.12}
          rippleIntensityScale={1.2}
          liquid={false}
          speed={0.3}
          edgeFade={0.15}
          transparent={true}
        />
      </div>

      {/* Decorative X patterns */}
      <DecorativeX
        size="xl"
        color="yellow"
        className="absolute top-20 right-10 z-0"
        delay={0}
      />
      <DecorativeX
        size="lg"
        color="gray"
        className="absolute top-40 left-10 z-0"
        delay={0.5}
      />
      <DecorativeX
        size="md"
        color="yellow"
        className="absolute bottom-20 right-1/4 z-0"
        delay={1}
      />
      <DecorativeX
        size="sm"
        color="white"
        className="absolute bottom-40 left-1/3 z-0"
        delay={1.5}
      />

      {/* Main content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Layout;
