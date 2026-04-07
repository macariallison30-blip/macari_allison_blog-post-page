import { useState } from 'react';

function CommentSection({ postId, id, comments, setComments }) {
  const actualPostId = postId || id;

console.log('postId:', postId);
console.log('id:', id);
console.log('actualPostId:', actualPostId);

  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !comment.trim()) {
      setError('Both fields are required.');
      return;
    }

    if (!actualPostId) {
      setError('Post ID is missing.');
      return;
    }

    setError('');

    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${actualPostId}/comments`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            postId: Number(actualPostId),
            name: name,
            email: `${name}@example.com`,
            body: comment
          })
        }
      );

      if (!response.ok) {
        throw new Error('Failed to post comment.');
      }

      const newComment = await response.json();

      setComments((prev) => [newComment, ...(prev || [])]);

      setName('');
      setComment('');
    } catch (err) {
      setError('Unable to submit comment.');
    }
  }

  return (
    <section className="comments-section">
      <h3>Comments</h3>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <textarea
          name="comment"
          placeholder="Write your comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        ></textarea>

        {error && <p className="error-text">{error}</p>}

        <div className="button-row">
          <button type="submit" className="submit-btn">
            Submit
          </button>
        </div>
      </form>

      <div className="existing-comments">
        <h4>Comment List:</h4>

        {!comments || comments.length === 0 ? (
          <p>No comments yet. Be the first to comment!</p>
        ) : (
          <ul>
            {comments.map((item) => (
              <li key={item.id}>
                <strong>{item.name}:</strong> {item.body}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default CommentSection;