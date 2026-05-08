import React from "react";
import { Link } from "react-router-dom";
import "./Profile.css";

const Profile = () => {
  return (
    <main className="profile-page">
      <div className="profile-wrapper">
        <aside className="profile-sidebar">
          <div className="profile-user">
            <div className="profile-avatar">👤</div>

            <div className="profile-auth">
              <a href="#">Sign in</a>
              <span>|</span>
              <a href="#">Register</a>
            </div>
          </div>

          <nav className="profile-menu">
            <Link to="/">
              <span>⌂</span>
              Home
            </Link>

            <a href="#">
              <span>☷</span>
              Categories
            </a>

            <a href="#">
              <span>♡</span>
              Favorites
            </a>

            <a href="#">
              <span>▣</span>
              My orders
            </a>
          </nav>

          <nav className="profile-menu border-menu">
            <a href="#">
              <span>◎</span>
              English | USD
            </a>

            <a href="#">
              <span>☎</span>
              Contact us
            </a>

            <a href="#">
              <span>▦</span>
              About
            </a>
          </nav>

          <nav className="profile-bottom-links">
            <a href="#">User agreement</a>
            <a href="#">Partnership</a>
            <a href="#">Privacy policy</a>
          </nav>
        </aside>

        <div className="profile-dark-area"></div>
      </div>
    </main>
  );
};

export default Profile;