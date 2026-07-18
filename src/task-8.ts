import axios from "axios";

function showTask8(): void {
  console.log("--------------------");
  console.log("task-8");

  interface Post {
    id: number;
    title: string;
    body: string;
  }

  async function fetchPosts(): Promise<Post[]> {
    const response = await axios.get<Post[]>(
      "https://jsonplaceholder.typicode.com/posts",
    );
    return response.data;
  }

  fetchPosts().then((posts) => {
    console.log(posts[0].title);
  });
}

setTimeout(showTask8, 1000);
