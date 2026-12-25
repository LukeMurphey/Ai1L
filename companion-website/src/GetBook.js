import React from "react";
import { Link } from "react-router-dom";
import { RESOURCES } from "./URLs";

export const BUY_URL =
  "https://www.lulu.com/en/us/shop/luke-murphey/apologetics-in-almost-one-lesson/paperback/product-149j4mvr.html";

const GetBook = () => (
  <div className="page">
    <section className="hero">
      <div className="hero__cover">
        <img
          src="/Single Lesson Cover.png"
          alt="Cover of Apologetics in (almost) One Lesson"
        />
      </div>
      <div className="hero__body">
        <p className="eyebrow">Study guide for classes and small groups</p>
        <h1 className="hero__title">Apologetics in (almost) One Lesson</h1>
        <p className="lead">
          A defense of the New Testament the way the New Testament defends
          itself: as eyewitness testimony centered on the resurrection.
        </p>

        <div className="actions">
          <a className="btn btn--primary" href="files/study_guide.pdf" target="_blank" rel="noopener noreferrer">
            Download book (free PDF)
          </a>
          <a className="btn btn--secondary" href={BUY_URL} target="_blank" rel="noopener noreferrer">
            Buy the printed book
          </a>
        </div>
        <p className="fine-print">
          The material is free. The printed guide costs only what printing
          costs; the author makes no profit.
        </p>
      </div>
    </section>

    <section className="panel">
      <h2>What the guide defends</h2>
      <ol className="claims">
        <li>
          <span className="claims__num">1</span>
          <span>Jesus of Nazareth was resurrected.</span>
        </li>
        <li>
          <span className="claims__num">2</span>
          <span>
            The primary source accounts (the New Testament) came from
            eyewitnesses.
          </span>
        </li>
      </ol>
      <p>
        It makes the evidence approachable and easier to defend, while
        introducing some of the latest research in New Testament studies.
      </p>
      <Link className="text-link" to={RESOURCES}>
        Browse slides and further reading &rarr;
      </Link>
    </section>
  </div>
);

export default GetBook;
