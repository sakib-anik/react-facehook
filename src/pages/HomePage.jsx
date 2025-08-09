// import { useAuth } from "../hooks/useAuth";
import { useEffect } from "react";
import { actions } from "../actions";
import NewPost from "../components/posts/NewPost";
import PostList from "../components/posts/PostList";
import useAxios from "../hooks/useAxios";
import { usePost } from "../hooks/usePost";
export default function HomePage() {
  // const { auth } = useAuth();
  const { state, dispatch } = usePost();
  const { api } = useAxios();

  useEffect(() => {
    dispatch({ type: actions.post.DATA_FETCHING });

    const fetchPosts = async () => {
      try {
        const response = await api.get(
          `${import.meta.env.VITE_SERVER_BASE_URL}/posts`
        );
        if (response.status === 200) {
          // console.log("data: " + response.data);
          // response.data.forEach((element) => {
          //   for (const [key, value] of Object.entries(element)) {
          //     console.log(`${key}: ${value}`);
          //   }
          // });
          dispatch({
            type: actions.post.DATA_FETCHED,
            data: response.data.reverse(),
          });
        }
      } catch (error) {
        console.error(error);
        dispatch({ type: actions.post.DATA_FETCH_ERROR, error: error.message });
      }
    };

    fetchPosts();
  }, []);
  // console.log(auth);
  if (state?.loading) {
    return <div className="">We are working...</div>;
  }

  if (state?.error) {
    return (
      <div className="">Error in fetching posts {state?.error?.message}</div>
    );
  }

  return (
    <div className="">
      {/* <p>HomePage</p>
      <Link to="/me">Go to Profile Page</Link> */}
      <NewPost />
      <PostList posts={state?.posts} />
    </div>
  );
}
