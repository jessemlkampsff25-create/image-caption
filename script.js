async function generate() {
  const file = document.getElementById("imageInput").files[0];
  const style = document.getElementById("style").value;
  const result = document.getElementById("result");

  if (!file) {
    result.textContent = "请先上传图片";
    return;
  }

  const reader = new FileReader();
  reader.readAsDataURL(file);
  reader.onload = async () => {
    const base64Image = reader.result.split(",")[1];

    result.textContent = "生成中…";

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer YOUR_API_KEY"
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text: `请根据这张图片生成${style}的中文文案。` },
              {
                type: "image_url",
                image_url: {
                  url: `data:image/jpeg;base64,${base64Image}`
                }
              }
            ]
          }
        ]
      })
    });

    const data = await response.json();
    result.textContent = data.choices[0].message.content;
  };
}
