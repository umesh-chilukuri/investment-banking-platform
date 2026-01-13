import Navbar from "./Navbar";


const MainLayout = ({ children }: any) => {
  return (
    <div>
      <Navbar />
      <main>{children}</main>
    </div>
  );
};

export default MainLayout;