import blogs from "../../data/blogs";
import "./Blogs.css";
import { Link } from "react-router-dom";

const Blogs = () => {
  const [featured, ...rest] = blogs;
  const list = rest.slice(0, 3);
  return (
    <section className="blog-preview">
      <div className="container">
        <div className="blog-preview-head">
          <h2>The journal</h2>
          <Link to="/blogs" className="blog-preview-all">
            All Articles
          </Link>
        </div>

        <div className="blog-preview-body">
          <Link to={`/blogs/${featured.slug}`} className="blog-featured">
            <div className="blog-featured-img">
              <img src={featured.image} alt={featured.title} />
            </div>
            <span className="blog-label">
              {featured.category} · {featured.date}
            </span>
            <h3>{featured.title}</h3>
            <p>{featured.excerpt}</p>
          </Link>

          <ul className="blog-list">
            {list.map((post) => (
              <li key={post.id}>
                <Link to={`/blogs/${post.slug}`} className="blog-list-item">
                  <span className="blog-label">
                    {post.category} · {post.date}
                  </span>
                  <span className="blog-list-title">{post.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Blogs;
