export default function PostCommentList({ comments }) {
  return (
    <div className="space-y-4 divide-y divide-lighterDark pl-2 lg:pl-3">
      {comments &&
        comments.map((comment, index) => (
          <div key={index} className="flex items-center gap-3 pt-4">
            <img
              className="max-w-6 max-h-6 rounded-full"
              src={
                comment?.author?.avatar != null
                  ? `${import.meta.env.VITE_SERVER_BASE_URL}/${
                      comment?.author?.avatar
                    }`
                  : "https://i.pravatar.cc/150?img=5"
              }
              alt="avatar"
            />
            <div>
              <div className="flex gap-1 text-xs lg:text-sm">
                <span>{comment.author?.name}:</span>
                <span>{comment.comment}</span>
              </div>
            </div>
          </div>
        ))}
    </div>
  );
}
