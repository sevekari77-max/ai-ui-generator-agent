type ModalProps = {
  title: string;
  content: string;
};

export function Modal({ title, content }: ModalProps) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50">
      <div className="bg-white p-6 rounded shadow-md w-96">
        <h2 className="font-semibold mb-2">{title}</h2>
        <p>{content}</p>
      </div>
    </div>
  );
}
