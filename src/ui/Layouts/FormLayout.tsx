import { useId, type FormEvent, type ReactNode } from 'react';

type FormLayoutProps = {
  children: ReactNode;
  title: string;
  subtitle: string;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
};

export const FormLayout = ({
  children,
  title,
  subtitle,
  onSubmit,
}: FormLayoutProps) => {
  const titleId = useId();
  const subtitleId = useId();

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 mx-auto mb-8 w-auto max-w-md duration-500 md:mb-0 md:w-full">
      <form
        onSubmit={onSubmit}
        aria-labelledby={titleId}
        aria-describedby={subtitleId}
        className="space-y-8 rounded-3xl bg-linear-to-br from-blue-600 to-blue-700 p-8 shadow-2xl ring-1 ring-white/20"
      >
        <div className="text-center">
          <h2
            id={titleId}
            className="sm-md:text-2xl text-lg font-extrabold tracking-tight text-white uppercase md:text-3xl"
          >
            {title}
          </h2>
          <p id={subtitleId} className="mt-2 text-sm text-blue-100/60">
            {subtitle}
          </p>
        </div>

        {children}
      </form>
    </div>
  );
};
