import https from 'https';

const listToTest = [
  // Leo (2023)
  { title: 'Leo', poster: '/pD6sL4vntUOXHmuvJPPZAgUxuf9.jpg', backdrop: '/t5zCBSB5xMDKcDqe91qahCOUYVV.jpg' },
  { title: 'Leo', poster: '/bOGkgRGdhrBYJSLpMumOHRStSrF.jpg', backdrop: '/7nr0sL3f260qS43a8c6GgZ1f4y.jpg' },
  { title: 'Leo', poster: '/1w0S0k1Y9h7Yg9c1.jpg' },
  
  // Vikram (2022)
  { title: 'Vikram', poster: '/7X03q90Yy7mB3h69fL38n7oN7n.jpg', backdrop: '/jau1vV3a9n8m1b2c3d4e5.jpg' },
  { title: 'Vikram', poster: '/m3k8m9l2w3n4v5p6.jpg' },
  { title: 'Vikram', poster: '/v3Y7w7nB1m5p7q9r0s2t4u6.jpg' },
  
  // Jailer (2023)
  { title: 'Jailer', poster: '/qX7P1Y9v8m3n5p2k6l4w.jpg' },
  { title: 'Jailer', poster: '/a8k8m9l2w3n4v5p6.jpg' },
  
  // Ponniyin Selvan
  { title: 'Ponniyin Selvan', poster: '/1X7v3q5Y7mB3h69fL38n7oN.jpg' },
  { title: 'Ponniyin Selvan', poster: '/o9A2fV3u8k1m6n4l7p9q.jpg' },

  // The Last of Us (TV 100088)
  { title: 'The Last of Us', poster: '/uKvVjHNqB5VmOrdxqAt2V7JMrne.jpg' },
  { title: 'The Last of Us', poster: '/dKqa85GvCsu6c4x1j1Xb3ZgB2K.jpg' },
  { title: 'The Last of Us', poster: '/u3bZgnGQ9T01sWNhyveQz0wH0Hl.jpg' },
  
  // Superman (2025/2026)
  { title: 'Superman', poster: '/ombsmhYNq8vNOh6zsNmep9MDpfa.jpg' },
  { title: 'Superman', poster: '/kI83jP0wS7rL9L73sA87fQ14.jpg' },
  { title: 'Superman', poster: '/d5NXSklXo0qyIYkgV94XAgMIckC.jpg' },
  
  // Minecraft Movie
  { title: 'Minecraft', poster: '/yfwN1Bv14N4Z7zS8O5p9sL8Wq.jpg' },
  { title: 'Minecraft', poster: '/2u7zS9w7nB1m5p7q9r0s2t4u6.jpg' },

  // Dune 2
  { title: 'Dune Part Two', poster: '/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg', backdrop: '/xOMo8BRK7PfcJv9JCnx7s520b2.jpg' },
  
  // Avatar
  { title: 'Avatar', poster: '/kyeqWdyUXW608qlYkRqosgbbJyK.jpg', backdrop: '/vL5LR6WdxWPjC4468f7P9f170jL.jpg' },
  
  // Pulp Fiction
  { title: 'Pulp Fiction', poster: '/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg', backdrop: '/suaEOtk1N1sgg2MTM7oZd2cfVp3.jpg' },
  
  // The Godfather
  { title: 'The Godfather', poster: '/3bhkrj58Vtu7enYsRolD1fZdja1.jpg', backdrop: '/tmU7whstcrGRR9F7hE3m48fFfqe.jpg' },
  
  // The Shawshank Redemption
  { title: 'The Shawshank Redemption', poster: '/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg' },
  { title: 'The Shawshank Redemption', poster: '/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg', backdrop: '/kXfqXt22dfjnmcuXVbZNaEdATR4.jpg' },
  
  // House of the Dragon
  { title: 'House of the Dragon', poster: '/1X4h40fcB4WWUmIBK0auT4zRBAV.jpg', backdrop: '/etj5da900vRjVOqG8v08o9Dk2I5.jpg' },
  
  // The Boys
  { title: 'The Boys', poster: '/2zmTngzbBmhwqqBuIRfnilneql8.jpg', backdrop: '/7cqKGQMnBP49vlG53FpAtPUqaIx.jpg' },
];

async function check(item) {
  return new Promise((resolve) => {
    https.get(`https://image.tmdb.org/t/p/w500${item.poster}`, (res) => {
      resolve({ ...item, status: res.statusCode });
    }).on('error', () => resolve({ ...item, status: 500 }));
  });
}

async function run() {
  for (const item of listToTest) {
    const res = await check(item);
    if (res.status === 200) {
      console.log(`FOUND 200: ${res.title} -> ${res.poster}`);
    }
  }
}

run();
