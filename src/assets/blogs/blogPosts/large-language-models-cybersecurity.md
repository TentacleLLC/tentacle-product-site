![Leveraging Large Language Models for Smarter Cybersecurity](https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/blog-assets/large-language-models-cybersecurity.png)

Deep learning large language models are like Hansel in Zoolander – so hot right now. 

![Zoolander](https://media2.giphy.com/media/wJgksbFoieotG/giphy.gif?cid=ecf05e4795xw9dj070kaaob8mbwqrmev3pdyihh0kpqpfjp5&ep=v1_gifs_search&rid=giphy.gif&ct=g)

The most well known of these, Chat-GPT, recently launched to the public, giving everyone an interface to leverage the power of these models. As a data scientist I hesitate to call models like Chat-GPT “AI” because they have actually been around for a few years and have been built upon classic machine learning techniques, but with every day that passes they continue to get more advanced and, for lack of a better word, smarter. At Tentacle, we have been working on leveraging these advancements to help make managing your cybersecurity infrastructure easier. We’ve recently launched [Tentacle AI Control Mapping](https://vimeo.com/818473009/b10643b757) on our platform, which should significantly decrease the amount of time spent on both answering security questionnaires and importing previously answered questionnaires to our platform.

## How Do Large Language Models Work? An Overview of the Technical Concepts
First, let’s take a look at the “wizard” behind the curtain of “AI”. While these models are incredibly complex on a technical level, they are simpler to understand conceptually than one may assume. 

With all language models, words, sentences, or passages get transformed into vector representations of themselves (called “embeddings”). Picture how the worlds “apple”, “tree”, “beaver”, and “bear” relate. You might associate an apple with an “apple tree”, but you wouldn’t necessarily associate it with a beaver (if your brain is broken like mine you might go directly to the sports realm and associate “apple” with “Apple Cup” which might lead you down the path of mascots of the Pac-12…). 

If you were to put these words on a two dimensional plane, they might look something like this:

![words arranged on a x y plane](https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/blog-assets/2d-graph.png)

Where each word is represented as the respective vectors [X,Y]:

![table of words arranged by their x and y association](https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/blog-assets/word-table.png#unrounded)

Deep learning neural networks (or more specifically “transformer models”), like the one powering our import tool at Tentacle, are able to not only begin to build a graph of words like the above example, they are also able to understand how those words might change in the context of the rest of the sentence by encoding not just individual words, but also the entire sequence of the passage.  

For example, suppose I asked you to encode “The beaver chewed through the apple tree and it nearly fell on the bear” into one vector. The simplest way to approach it might be to take the average of all of the vectors in the sentence (e.g. the bigram “apple tree” might have an encoding of [3,7.5]). However, averaging all of those vectors crucially misses what the “it” in that sentence is referring to. For humans this problem is easy to solve – we’re all able to pick up via context that “it” refers to the apple tree. Previously, language models like a bag-of-words model would have had a hard time understanding that context.

Modern transformers models like the one powering our Import tool at Tentacle are able to leverage state-of-the-art techniques including adding an “attention layer” – an indication for the model for which words provide or need context – and masking (hiding) individual words in the middle of a sentence and making the model predict what that word should be (in our example “it” could be masked and the model would make a guess about whether “it” is a beaver, an apple tree, or a bear). Here is an excellent primer on how those transformers models work: [https://huggingface.co/learn/nlp-course/chapter1/4?fw=pt](https://huggingface.co/learn/nlp-course/chapter1/4?fw=pt)

## Understanding Similarity: Cosine Similarity and Comparison of Questionnaire Responses
Here’s an example question to be imported from a SOC-2 questionnaire:: 

Does the organization implement and maintain policies and procedures to conduct proper due diligence prior to engaging with service providers?

That question gets transformed into this 768-length vector:

![example of words transformed into a vector](https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/blog-assets/vector-transform.png)

That vector then gets compared to all of the vectors generated from Tentacle’s question block library using a classic distance measuring technique called “cosine similarity” (for the linear algebra-inclined among us it’s the dot product of two vectors divided by the magnitude of those two vectors). The result is a number between 0 and 1 that can be interpreted as a rough percentage of how similar two passages are – the percentage score we show on Tentacle is just the cosine similarity between your imported question and the matching block in our library.

## Fine-Tuning and Data Usage: How Tentacle AI Control Mapping Leverages Language Models
We’ve taken a base model and fine-tuned it based on some human-labeled data that we’ve created. This helps generalized language models like the one we’re using pick up on some of the more technical terms in their respective space. As you import questionnaires and respond to the model’s suggested matches, we will continue to retrain and fine tune our model. On the whole the differences are pretty miniscule (only a few percentage points in similarity), but it really begins to matter for more domain-specific language, say “​​Sender Policy Framework (SPF)” – the model will begin to understand that on our platform “SPF” doesn’t refer to sunscreen. 

## Simplifying Cybersecurity Infrastructure and Management with LLMs
One of our [central philosophies when designing features at Tentacle](https://tentacle.co/blog/post/broken-information-security-assessments) is how we can leverage technology to make cybersecurity management easier and, well, more manageable. We believe that, over time, our LLM will enable us to implement even more ease-of-use features (e.g. mapping new vulnerabilities to our question blocks and informing the user on their posture on those blocks). Allowing users to import assessments they’ve already answered and mapping them towards our question blocks, which in turn maps those answered questions to other controls they may have never answered before, is not only one small step, but also a giant leap towards simplifying cybersecurity for everyone.
