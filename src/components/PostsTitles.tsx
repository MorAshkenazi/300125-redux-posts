import { FunctionComponent } from "react";
import { useSelector } from "react-redux";
import { Post } from "../interfaces/Post";

interface PostsTitlesProps {}

const PostsTitles: FunctionComponent<PostsTitlesProps> = () => {
  // get posts array from store
  let postsArr = useSelector((state: any) => state.postsState.posts);
  return (
    <>
      <h1 className="text-center">POSTS TITLES</h1>
      {postsArr ? (
        <ul>
          {postsArr.map((post: Post) => (
            <li key={post.id}>{post.title}</li>
          ))}
        </ul>
      ) : (
        <p>No posts</p>
      )}
    </>
  );
};

export default PostsTitles;
