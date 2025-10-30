import { Post } from "../interfaces/Post";

// state
export class PostsState {
  posts: Post[] = [];
}

// action types
export enum PostsActionType {
  AddPost = "AddPost",
  UpdatePost = "UpdatePost",
  DeletePost = "DeletePost",
  SetAllPosts = "SetAllPosts",
}

// actions
export interface PostsAction {
  type: PostsActionType;
  payload: any; // number | Post | Post[]
}

// actions creators
// פונקציות המייצרות פעולות שמיועדות לביצוע בחנות
// מי שמשתמש בפונקציות האלו הן הקומפוננטות
export function addPostAction(post: Post): PostsAction {
  return { type: PostsActionType.AddPost, payload: post };
}

export function updatePostAction(post: Post): PostsAction {
  return { type: PostsActionType.UpdatePost, payload: post };
}

export function deletePostAction(id: number): PostsAction {
  return { type: PostsActionType.DeletePost, payload: id };
}

export function setAllPostsAction(posts: Post[]): PostsAction {
  return { type: PostsActionType.SetAllPosts, payload: posts };
}

// reducer
// בורר הפעולות
export function postsReducer(
  currentState: PostsState = new PostsState(),
  action: PostsAction
): PostsState {
  // copy current state - deep copy
  const newState = { ...currentState, posts: { ...currentState.posts } };
  switch (action.type) {
    case PostsActionType.AddPost:
      newState.posts.push(action.payload);
      break;
    case PostsActionType.UpdatePost:
      let indexToUpdate = newState.posts.findIndex(
        (p) => p.id == action.payload.id
      );
      newState.posts[indexToUpdate] = action.payload;
      break;
    case PostsActionType.DeletePost:
      let indexToDelete = newState.posts.findIndex(
        (p) => p.id == action.payload
      );
      newState.posts.splice(indexToDelete, 1);
      break;
    case PostsActionType.SetAllPosts:
      newState.posts = action.payload;
      break;
  }
  return newState;
}
