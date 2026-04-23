import type { ReactElement } from "react";

const Modal = ({
  open,
  onClose,
  children,
}: {
  open: boolean;
  onClose: () => void;
  children: ReactElement | ReactElement[];
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center">
      <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md mx-4">
        <button
          onClick={onClose}
          className="float-right text-gray-400 hover:text-gray-600"
        >
          ✕
        </button>

        <div className="mt-4">{children}</div>
      </div>
    </div>
  );
};
export default Modal;
