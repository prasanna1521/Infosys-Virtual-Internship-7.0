import topics from "../data/topics";

export function getRecommendedTopic() {

  const completedTopics =
    JSON.parse(
      localStorage.getItem("completedTopics")
    ) || [];

  let level = "Beginner";

  if (completedTopics.length >= 30) {
    level = "Intermediate";
  }

  if (completedTopics.length >= 55) {
    level = "Advanced";
  }

  const availableTopics =
    topics[level].filter(
      topic => !completedTopics.includes(topic)
    );

  if (availableTopics.length === 0) {

    return {

      level,

      topic: topics[level][0]

    };

  }

  const randomTopic =
    availableTopics[
      Math.floor(
        Math.random() * availableTopics.length
      )
    ];

  return {

    level,

    topic: randomTopic

  };

}

export function saveCompletedTopic(topic) {

  const completedTopics =
    JSON.parse(
      localStorage.getItem("completedTopics")
    ) || [];

  if (!completedTopics.includes(topic)) {

    completedTopics.push(topic);

    localStorage.setItem(
      "completedTopics",
      JSON.stringify(completedTopics)
    );

  }

}