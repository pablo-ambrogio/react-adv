import { BrowserRouter, NavLink, Route } from "react-router-dom";
import { LazyPage1, LazyPage2, LazyPage3 } from "../pages";

export const LazyLayout = () => {
    return (
        <div>
            <h1>LazyLayout Page</h1>


            <ul>
                <li>
                    <NavLink to="lazy1">Lazy 1</NavLink>
                </li>
                <li>
                    <NavLink to="lazy2">Lazy 2</NavLink>
                </li>
                <li>
                    <NavLink to="lazy3">Lazy 3</NavLink>
                </li>
            </ul>

            <BrowserRouter>
                <Route path="/lazy1" component={LazyPage1} />
                <Route path="/lazy2" component={LazyPage2} />
                <Route path="/lazy3" component={LazyPage3} />
            </BrowserRouter>
        </div>
    )
}

export default LazyLayout;