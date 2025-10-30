import { FunctionComponent, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch } from "redux";
import { PostsAction, setAllPostsAction } from "../redux/PostsState";
import { Post } from "../interfaces/Post";

interface AllPostsProps {}

const AllPosts: FunctionComponent<AllPostsProps> = () => {
  // get posts array from store
  let postsArr = useSelector((state: any) => state.postsState.posts);
  const dispatch = useDispatch<Dispatch<PostsAction>>();
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((posts) => {
        dispatch(setAllPostsAction(posts));
      });
  }, []);
  return (
    <>
      <h1 className="text-center">ALL POSTS</h1>
      {postsArr.length ? (
        <table>
          <thead>
            <tr>
              <th>id</th>
              <th>title</th>
              <th>body</th>
              <th>userId</th>
            </tr>
          </thead>
          <tbody>
            {postsArr.map((post: Post) => (
              <tr key={post.id}>
                <td>{post.id}</td>
                <td>{post.title}</td>
                <td>{post.body}</td>
                <td>{post.userId}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No posts</p>
      )}
    </>
  );
};

export default AllPosts;
