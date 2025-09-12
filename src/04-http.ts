/**
 * Типізація HTTP-запитів з Axios
 *
 * https://dummyjson.com/docs/posts
 */

import axios from "axios";

interface Post {
  id: number;
  title: string;
  body: string;
  tags: string[];
  reactions: {
    likes: number;
    dislikes: number;
  };
  views: number;
  userId: number;
}

interface GetPostsResponse {
  posts: Post[];
  total: number;
  skip: number;
  limit: number;
}

const getAllPosts = async () => {
  const { data } = await axios.get<GetPostsResponse>(
    "https://dummyjson.com/posts"
  );
  return data;
};

const getPostById = async (postId: number) => {
  const response = await axios.get<Post>(
    `https://dummyjson.com/posts/${postId}`
  );
  return response.data;
};

interface PostBody {
  title: string;
  body: string;
  userId: number;
}

const createPost = async (newPost: PostBody) => {
  const response = await axios.post<Post>(
    "https://dummyjson.com/posts/add",
    newPost
  );
  return response.data;
};



/***************** ADDITIONAL *****************/


// let a: unknown;

// a = 5;

// if (typeof a === "string") {
//   a.toUpperCase();
// }






// interface User {
//   name: string;
//   age: number;
// }

// interface AdminUser extends User {
//   admin: boolean;
// }

// const user1: AdminUser = {
//   name: "Alona",
//   age: 50,
//   admin: true,
// };

// type User = {
//   name: string;
//   age: number;
// };

// const user2: User & { admin: boolean } = {
//   name: "Alona",
//   age: 50,
//   admin: true,
// };

// interface User1 {
//   name: string;
// }

// interface User2 {
//   username: string;
// }

// const user1: User1 = {
//   name: "Ann",
// };

// const user2: User2 = {
//   username: "Ann",
// };

// type User = { name: string } | { username: string };

// const user1: User = {
//   name: "Ann",
// };

// const user2: User = {
//   username: "Ann",
// };

// interface Car {
//   color: string;
// }

// interface Car {
//   maxSpeed: number;
// }

// const car: Car = {
//   color: "red",
//   maxSpeed: 250,
// };

// type Car = {
//   color: string;
// };

// type Car = {
//   maxSpeed: number;
// } // error

// const car1: Car = {
//   color: "green",
//   // maxSpeed: 250,
// };
