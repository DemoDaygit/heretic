# Руководство по началу работы с Heretic

## Что такое Heretic?

Heretic - это инструмент командной строки для автоматического удаления цензуры ("safety alignment") из языковых моделей без дорогостоящего дообучения.

**Важно:** Heretic - это CLI-инструмент, а не веб-приложение. Однако есть несколько способов начать работу с ним.

---

## 🌐 Способ 1: Использование через браузер (Google Colab)

Это самый быстрый способ попробовать Heretic без установки на свой компьютер.

### Шаги:

1. **Откройте Google Colab в браузере Brave:**
   - Перейдите на https://colab.research.google.com/
   - Войдите с помощью Google аккаунта

2. **Создайте новый блокнот (notebook):**
   - Нажмите "Файл" → "Создать блокнот"

3. **Настройте GPU (обязательно!):**
   - Нажмите "Среда выполнения" → "Сменить среду выполнения"
   - Выберите "GPU" в качестве аппаратного ускорителя
   - Нажмите "Сохранить"

4. **Установите Heretic:**

   В первой ячейке введите и выполните:
   ```python
   !pip install heretic-llm
   ```

5. **Запустите Heretic:**

   В новой ячейке:
   ```python
   !heretic --help
   ```

   Или сразу начните обработку модели (пример с небольшой моделью):
   ```python
   !heretic Qwen/Qwen3-4B-Instruct-2507
   ```

### Ограничения Google Colab:
- Бесплатная версия имеет лимиты по времени использования GPU
- Могут потребоваться большие ресурсы для крупных моделей
- Colab Pro ($10/мес) дает больше GPU времени

---

## 💻 Способ 2: Локальная установка (Рекомендуется)

Для полноценной работы лучше установить Heretic на свой компьютер.

### Требования:

- **Python 3.10 или новее**
- **PyTorch 2.2+** (с поддержкой вашей видеокарты)
- **Видеокарта NVIDIA** с минимум 12GB VRAM (рекомендуется RTX 3090 или лучше)
- Около **45 минут** на обработку модели типа Llama-3.1-8B на RTX 3090

### Установка на Windows:

1. **Установите Python:**
   - Скачайте с https://www.python.org/downloads/
   - При установке отметьте "Add Python to PATH"

2. **Установите PyTorch с CUDA:**

   Откройте командную строку (Win+R → `cmd`) и выполните:
   ```bash
   pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu121
   ```

3. **Установите Heretic:**
   ```bash
   pip install heretic-llm
   ```

4. **Проверьте установку:**
   ```bash
   heretic --help
   ```

### Установка на Linux:

1. **Установите зависимости:**
   ```bash
   # Ubuntu/Debian
   sudo apt update
   sudo apt install python3.10 python3-pip

   # Fedora
   sudo dnf install python3 python3-pip
   ```

2. **Установите PyTorch:**
   ```bash
   pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu121
   ```

3. **Установите Heretic:**
   ```bash
   pip install heretic-llm
   ```

### Установка на macOS:

1. **Установите Python через Homebrew:**
   ```bash
   brew install python@3.10
   ```

2. **Установите PyTorch (MPS для Apple Silicon):**
   ```bash
   pip install torch torchvision torchaudio
   ```

3. **Установите Heretic:**
   ```bash
   pip install heretic-llm
   ```

---

## 🚀 Как использовать Heretic

### Базовое использование:

```bash
heretic Qwen/Qwen3-4B-Instruct-2507
```

Замените `Qwen/Qwen3-4B-Instruct-2507` на любую модель с Hugging Face, которую хотите обработать.

### Процесс работы:

1. **Автоматическая оптимизация:**
   - Heretic автоматически определит оптимальный размер батча
   - Начнется процесс удаления цензуры (занимает ~45 мин для модели 8B на RTX 3090)

2. **После завершения** вам будет предложено:
   - Сохранить модель локально
   - Загрузить на Hugging Face
   - Протестировать в чате
   - Любая комбинация вышеперечисленного

### Дополнительные опции:

```bash
# Посмотреть все доступные параметры
heretic --help

# Оценить уже обработанную модель
heretic --model google/gemma-3-12b-it --evaluate-model p-e-w/gemma-3-12b-it-heretic

# Использовать файл конфигурации
heretic --config my-config.toml
```

### Файл конфигурации:

Для детальной настройки посмотрите `config.default.toml` в репозитории.

---

## 📚 Полезные ресурсы

- **Готовые модели:** https://huggingface.co/collections/p-e-w/the-bestiary
- **GitHub репозиторий:** https://github.com/p-e-w/heretic
- **Документация по abliteration:** https://arxiv.org/abs/2406.11717

---

## ⚠️ Важные заметки

1. **Требования к памяти:**
   - Для моделей 7-8B параметров нужно минимум 12GB VRAM
   - Для больших моделей требуется больше памяти

2. **Время обработки:**
   - Зависит от размера модели и вашего оборудования
   - Llama-3.1-8B: ~45 минут на RTX 3090

3. **Легальность:**
   - Убедитесь, что у вас есть право модифицировать выбранную модель
   - Проверьте лицензию модели на Hugging Face

4. **Этика:**
   - Используйте инструмент ответственно
   - Heretic создан для исследовательских целей

---

## 🔧 Решение проблем

### "CUDA out of memory"
- Попробуйте модель меньшего размера
- Закройте другие приложения, использующие GPU
- Уменьшите размер батча в конфигурации

### "Model not found"
- Проверьте правильность имени модели на Hugging Face
- Убедитесь в наличии интернет-соединения
- Некоторые модели требуют авторизации (используйте `huggingface-cli login`)

### PyTorch не видит GPU
```bash
# Проверка доступности CUDA
python -c "import torch; print(torch.cuda.is_available())"

# Если False, переустановите PyTorch с правильной версией CUDA
```

---

## 💡 Рекомендуемые модели для начала

Начните с небольших моделей для экспериментов:

- `Qwen/Qwen3-4B-Instruct-2507` (4B параметров)
- `google/gemma-2-9b-it` (9B параметров)
- `meta-llama/Llama-3.1-8B-Instruct` (8B параметров, требует доступа)

---

## 📞 Поддержка

- **Issues:** https://github.com/p-e-w/heretic/issues
- **Email:** pew@worldwidemann.com

---

**Успешной работы с Heretic!** 🎉
