import { Outlet } from "react-router-dom";
import { Headers } from "../components/layoutCom";

export const PublicLayout = () => {
    return (
      <div className="pt-20">
        <Headers/>
        <main>
          <Outlet/>
        </main>
      </div>
    );
}
