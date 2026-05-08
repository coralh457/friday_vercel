const MAX_HISTORY = 10;

const userHistories_map = new Map();
const MAX_USERS = 10;

exports.saveHistory = (newhistory, history_id) => {
  if (newhistory.length > MAX_HISTORY) {
    newhistory.shift();
    newhistory.shift();
  }
  userHistories_map.set(history_id, newhistory);
  // TODO: up to 10 users delete the first one
  if (userHistories_map.size > MAX_USERS) {
    userHistories_map.delete(userHistories_map.keys().next().value);
  }
  return userHistories_map.get(history_id);


}

exports.getHistory = (history_id) => {
  let history = [];
  if (userHistories_map.has(history_id)) {
    history = userHistories_map.get(history_id);
  }
  return history;
}