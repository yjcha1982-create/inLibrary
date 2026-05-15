(function () {
  function parseStory(source, chapterPath) {
    const scenes = [];
    const lines = source.replace(/\r\n/g, "\n").split("\n");
    let scene = null;
    let choice = null;
    let body = [];

    function finishChoice() {
      if (scene && choice) {
        scene.choices.push(choice);
        choice = null;
      }
    }

    function finishScene() {
      if (!scene) return;
      finishChoice();
      scene.body = flushBody(body);
      scenes.push(scene);
      scene = null;
      body = [];
    }

    lines.forEach((raw, index) => {
      const line = raw.trimEnd();
      const trimmed = line.trim();

      if (!trimmed || trimmed.startsWith("//")) {
        if (scene && !choice) body.push("");
        return;
      }

      if (trimmed.startsWith("::")) {
        finishScene();
        scene = {
          id: trimmed.slice(2).trim(),
          title: "",
          image: "",
          body: [],
          choices: [],
          source: chapterPath
        };
        assert(scene.id, "Scene id is required", chapterPath, index);
        return;
      }

      assert(scene, "Content appears before a scene id", chapterPath, index);

      if (trimmed.startsWith("# ")) {
        scene.title = trimmed.slice(2).trim();
        return;
      }

      if (trimmed.startsWith("@image ")) {
        scene.image = trimmed.slice(7).trim();
        return;
      }

      if (trimmed.startsWith("- ")) {
        finishChoice();
        choice = {
          id: `${scene.id}_choice_${scene.choices.length + 1}`,
          text: trimmed.slice(2).trim(),
          to: "",
          conditions: [],
          effects: { stats: {}, randomStats: [], chanceStats: [], flags: {} },
          randomRoutes: []
        };
        return;
      }

      if (choice && trimmed.startsWith("? ")) {
        choice.conditions.push(parseCondition(trimmed.slice(2).trim(), chapterPath, index));
        return;
      }

      if (choice && trimmed.startsWith("-> ")) {
        choice.to = trimmed.slice(3).trim();
        return;
      }

      if (choice && trimmed.startsWith("+ ")) {
        const effect = parseStatEffect(trimmed.slice(2).trim(), chapterPath, index);
        if (effect.range) {
          choice.effects.randomStats.push(effect);
        } else {
          choice.effects.stats[effect.key] = (choice.effects.stats[effect.key] || 0) + effect.delta;
        }
        return;
      }

      if (choice && trimmed.startsWith("% ")) {
        parseChanceDirective(choice, trimmed.slice(2).trim(), chapterPath, index);
        return;
      }

      if (choice && trimmed.startsWith("! ")) {
        const effect = parseFlagEffect(trimmed.slice(2).trim(), chapterPath, index);
        choice.effects.flags[effect.key] = effect.value;
        return;
      }

      if (choice) {
        throw makeError("Unknown choice directive", chapterPath, index);
      }

      body.push(line);
    });

    finishScene();
    return scenes;
  }

  function flushBody(lines) {
    const paragraphs = [];
    let current = [];

    lines.forEach((line) => {
      if (!line.trim()) {
        if (current.length) {
          paragraphs.push(current.join(" ").trim());
          current = [];
        }
        return;
      }
      current.push(line.trim());
    });

    if (current.length) paragraphs.push(current.join(" ").trim());
    return paragraphs;
  }

  function parseCondition(value, chapterPath, index) {
    const match = value.match(/^([A-Za-z_][\w-]*)\s*(>=|<=|==|!=|>|<)\s*(.+)$/);
    if (!match) throw makeError("Invalid condition", chapterPath, index);
    const [, key, op, raw] = match;
    const parsedValue = parseValue(raw);
    const target = typeof parsedValue === "boolean" ? "flag" : "stat";
    return { [target]: key, op, value: parsedValue };
  }

  function parseStatEffect(value, chapterPath, index) {
    const rangeMatch = value.match(/^([A-Za-z_][\w-]*)\s+(-?\d+)\.\.(-?\d+)$/);
    if (rangeMatch) {
      return {
        key: rangeMatch[1],
        min: Number(rangeMatch[2]),
        max: Number(rangeMatch[3]),
        range: true
      };
    }

    const match = value.match(/^([A-Za-z_][\w-]*)\s+(-?\d+)$/);
    if (!match) throw makeError("Invalid stat effect", chapterPath, index);
    return { key: match[1], delta: Number(match[2]) };
  }

  function parseChanceDirective(choice, value, chapterPath, index) {
    const routeMatch = value.match(/^(\d{1,3})\s*->\s*([A-Za-z_][\w-]*)$/);
    if (routeMatch) {
      choice.randomRoutes.push({
        chance: normalizeChance(Number(routeMatch[1]), chapterPath, index),
        to: routeMatch[2]
      });
      return;
    }

    const statMatch = value.match(/^(\d{1,3})\s+\+\s+(.+)$/);
    if (statMatch) {
      const effect = parseStatEffect(statMatch[2], chapterPath, index);
      choice.effects.chanceStats.push({
        chance: normalizeChance(Number(statMatch[1]), chapterPath, index),
        ...effect
      });
      return;
    }

    throw makeError("Invalid chance directive", chapterPath, index);
  }

  function normalizeChance(chance, chapterPath, index) {
    if (chance < 1 || chance > 99) {
      throw makeError("Chance must be between 1 and 99", chapterPath, index);
    }
    return chance;
  }

  function parseFlagEffect(value, chapterPath, index) {
    const match = value.match(/^([A-Za-z_][\w-]*)\s+(.+)$/);
    if (!match) throw makeError("Invalid flag effect", chapterPath, index);
    return { key: match[1], value: parseValue(match[2]) };
  }

  function parseValue(raw) {
    const value = raw.trim();
    if (value === "true") return true;
    if (value === "false") return false;
    if (/^-?\d+$/.test(value)) return Number(value);
    return value.replace(/^["']|["']$/g, "");
  }

  function assert(ok, message, chapterPath, index) {
    if (!ok) throw makeError(message, chapterPath, index);
  }

  function makeError(message, chapterPath, index) {
    return new Error(`${message} at ${chapterPath}:${index + 1}`);
  }

  window.StoryParser = { parseStory };
})();
