import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { MessageData } from "@/utils/MessageGenerator";
import { AnimatedListItem } from "@/components/AnimatedListItem";
import { Plus, Archive } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-300">
      <div className="h-[400px] w-full max-w-lg">
        <EmailComponent />
      </div>
    </main>
  );
}

const EmailComponent = () => {
  const [messages, setMessages] = useState<MessageData[]>([]);
  const [selectedMessages, setSelectedMessages] = useState<string[]>([]);
  const [inputText, setInputText] = useState<string>("");

  // Функции для работы с localStorage
  const saveToLocalStorage = (messages: MessageData[]) => {
    try {
      localStorage.setItem('todo-messages', JSON.stringify(messages));
    } catch (error) {
      console.error('Ошибка сохранения в localStorage:', error);
    }
  };

  const loadFromLocalStorage = (): MessageData[] => {
    try {
      const stored = localStorage.getItem('todo-messages');
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Ошибка загрузки из localStorage:', error);
      return [];
    }
  };

  // Загружаем данные при монтировании компонента
  useEffect(() => {
    const storedMessages = loadFromLocalStorage();
    setMessages(storedMessages);
  }, []);

  // Сохраняем данные при изменении messages
  useEffect(() => {
    saveToLocalStorage(messages);
  }, [messages]);

  const addMessage = () => {
    if (inputText.trim() === "") return;
    
    const newMessage: MessageData = {
      id: Date.now().toString(), // Простой способ генерации ID
      content: [inputText.trim(), "Завдання"] // Первый элемент - введенный текст, второй - категория
    };

    setMessages((prev) => {
      return [...prev, newMessage];
    });
    
    setInputText(""); // Очищаем инпут после добавления
  };

  const toggleMessage = (id: string) => {
    if (selectedMessages.includes(id)) {
      setSelectedMessages((prev) => {
        return prev.filter((i) => i != id);
      });
    } else {
      setSelectedMessages((prev) => {
        return [...prev, id];
      });
    }
  };

  const archiveMessages = () => {
    setMessages((prev) =>
      prev.filter((message) => !selectedMessages.includes(message.id))
    );
    setSelectedMessages([]);
  };

  return (
    <div className="bg-white rounded-xl">
      <div className="flex flex-col gap-3 w-full border-b-zinc-100 border-b-[1px] p-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Введіть текст завдання..."
            className="flex-1 px-3 py-2 border border-zinc-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                addMessage();
              }
            }}
          />
          <button
            className="w-12 h-12 flex items-center justify-center bg-emerald-500 text-white rounded-md hover:bg-emerald-600 disabled:bg-zinc-300 disabled:cursor-not-allowed transition-colors"
            onClick={addMessage}
            disabled={inputText.trim() === ""}
            title="Додати завдання"
          >
            <Plus size={20} />
          </button>
        </div>
        <div className="flex justify-end">
          <button
            className="w-10 h-10 flex items-center justify-center text-red-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
            onClick={archiveMessages}
            title="Архівувати вибрані"
          >
            <Archive size={18} />
          </button>
        </div>
      </div>
      <div className="overflow-y-scroll px-3 py-2 max-h-[400px]">
        <ul>
          <AnimatePresence initial={false}>
            {messages.length == 0 && (
              <AnimatedListItem>
                <h1 className="text-center font-semibold py-4 text-zinc-500">
                  У вас поки немає завдань.
                </h1>
              </AnimatedListItem>
            )}
            {[...messages].reverse().map((message) => (
              <AnimatedListItem key={message.id}>
                <div className="py-0.5 transition">
                  <button
                    onClick={() => toggleMessage(message.id)}
                    className={`flex flex-col w-full p-4 rounded-md transition-colors ${
                      selectedMessages.includes(message.id)
                        ? "bg-blue-400"
                        : "bg-white"
                    }`}
                  >
                    <p
                      className={`font-medium transition-colors ${
                        selectedMessages.includes(message.id)
                          ? "text-white"
                          : "text-zinc-600"
                      }`}
                    >
                      {message.content[0]}
                    </p>
                    <span
                      className={`text-sm transition-colors ${
                        selectedMessages.includes(message.id)
                          ? "text-zinc-100"
                          : "text-zinc-400"
                      }`}
                    >
                      {message.content[1]}
                    </span>
                  </button>
                </div>
              </AnimatedListItem>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </div>
  );
};
