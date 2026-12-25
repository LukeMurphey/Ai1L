import React, { Component } from "react";
import {
  HashRouter as Router,
  Switch,
  Route,
  NavLink,
} from "react-router-dom";
import GetBook from "./GetBook";
import About from "./About";
import Downloads, { downloadFileFromQuery } from "./Downloads";
import { MAIN, PREZOS, RESOURCES, DOWNLOADS, ABOUT } from "./URLs";
import "./App.css";

const isDownloadsRoute = (match, location) =>
  [RESOURCES, PREZOS, DOWNLOADS].some((path) =>
    location.pathname.startsWith(path)
  );

/**
 * The site header with the brand and primary navigation.
 */
export const SiteHeader = () => (
  <header className="site-header">
    <div className="site-header__inner">
      <NavLink to={MAIN} className="brand" aria-label="Apologetics in One Lesson home">
        <span className="brand__mark" aria-hidden="true">Ai1L</span>
        <span className="brand__name">Apologetics in (almost) One Lesson</span>
      </NavLink>
      <nav className="site-nav" aria-label="Primary">
        <NavLink exact to={MAIN} className="site-nav__link" activeClassName="is-active">
          Get the Book
        </NavLink>
        <NavLink to={RESOURCES} isActive={isDownloadsRoute} className="site-nav__link" activeClassName="is-active">
          Downloads
        </NavLink>
        <NavLink to={ABOUT} className="site-nav__link" activeClassName="is-active">
          About
        </NavLink>
      </nav>
    </div>
  </header>
);

/**
 * This component shows the main site navigation and uses a React router to show the content based on the URL.
 */
class MainSite extends Component {
  render() {
    // Try to download any files requested as a short-link
    // This failed if it returns a string (which contains a message)
    const downloadMessage = downloadFileFromQuery();

    return (
      <Router>
        <div className="site">
          <SiteHeader />

          <main className="site-main">
            {downloadMessage && (
              <div className="notice notice--error" role="alert">
                {downloadMessage}
              </div>
            )}

            <Switch>
              <Route exact path={MAIN}>
                <GetBook />
              </Route>
              <Route path={RESOURCES}>
                <Downloads />
              </Route>
              <Route path={PREZOS}>
                <Downloads />
              </Route>
              <Route path={DOWNLOADS}>
                <Downloads />
              </Route>
              <Route path={ABOUT}>
                <About />
              </Route>
            </Switch>
          </main>

          <footer className="site-footer">
            <p>Free study materials for Bible classes and small groups.</p>
          </footer>
        </div>
      </Router>
    );
  }
}

export default MainSite;
