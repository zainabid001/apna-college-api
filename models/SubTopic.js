const mongoose = require('mongoose');
const Topic = require('./Topic');
const linkValidator = {
  validator: function (v) {
    if (!v) return false;
    const trimmed = v.trim();
    // allow full http/https URLs or local paths starting with /
    return /^https?:\/\/[^\s]+$/.test(trimmed) || /^\/[^\s]+$/.test(trimmed);
  },
  message: props => `${props.value} is not a valid URL or local path!`
};
const subTopicSchema = new mongoose.Schema({
  topic: { type: mongoose.Schema.Types.ObjectId, ref: 'Topic', required: true },
  name: { type: String, required: true },
  isComplete: { type: Boolean, default: false },
  leetcodeLink: { type: String, required: true, validate: linkValidator },
  youtubeLink: { type: String, required: true, validate: linkValidator },
  articleLink: { type: String, required: true, validate: linkValidator },
  level: { type: String, required: true }
}, { timestamps: true });

const SubTopic = mongoose.model('SubTopic', subTopicSchema);
module.exports = SubTopic;
