function PageContent({ children }) {
  return (
    <main className="flex w-full flex-1 flex-col">
      {children}
    </main>
  );
}

export default PageContent;