import { lazy, LazyExoticComponent } from 'react';
import NoLazy from '../01-lazyload-v5/pages/NoLazy';
import { LazyPage1, LazyPage2, LazyPage3 } from '../01-lazyload-v5/pages';

type JSXComponent = () => JSX.Element;

interface Route {
    path        : string;
    Component   : LazyExoticComponent<JSXComponent> | JSXComponent;
    name        : string;
    children?   : Route[];
}

const LazyLayout = lazy( () => import(/* webpackChunkName: "LazyLayout" */ '../01-lazyload-v5/layout/LazyLayout'));

export const routes: Route[] = [
    {
        path        : '/lazyload',
        Component   : LazyLayout,
        name        : 'LazyLoading Nested'
    },
    {
        path        : '/nolazy',
        Component   : NoLazy,
        name        : 'No Lazy Loading'
    }
]