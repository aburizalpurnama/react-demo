import books from "@/app/api/db";

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  console.log("books:", books);

  const index = books.findIndex((book) => book.id === +id);
  if (index < 0) {
    console.log("id:", id);
    return Response.json({
      status: "failed",
      message: "failed to update, book not found",
    });
  }

  const book = await request.json();

  books[index] = book;

  return Response.json({
    status: "success",
    message: "success update book",
    data: books,
  });
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const index = books.findIndex((book) => book.id === +id);
  if (index < 0) {
    return Response.json({
      status: "failed",
      message: "failed to delete, book not found",
    });
  }

  books.splice(index, 1);

  return Response.json({
    status: "success",
    message: "success delete book",
    data: books,
  });
}
