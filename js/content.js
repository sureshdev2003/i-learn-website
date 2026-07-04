
document.addEventListener('DOMContentLoaded', function() {

    const featureRoadmap = document.querySelector('.roadmap');

    const defaultIcon = "lightbulb";

    function buildFeatureRoadMapItem(heading, description, tags, icon = defaultIcon) {

        const roadmapItem = document.createElement('div');
        roadmapItem.classList.add("roadmap-item");

        // Content
        const roadmapItemContent = document.createElement('div');
        roadmapItemContent.classList.add("roadmap-content");

        const roadmapItemIcon = document.createElement('div');
        roadmapItemIcon.classList.add("roadmap-feature-icon");
        roadmapItemIcon.ariaHidden = true;
        // roadmapItemIcon.innerHTML += `<i class="fas fa-${icon || defaultIcon}"></i>`;

        const roadmapItemHeading = document.createElement('h3');
        roadmapItemHeading.textContent = heading;

        const roadmapItemDescription = document.createElement('p');
        roadmapItemDescription.textContent = description;

        const roadmapItemTag = document.createElement('span');
        roadmapItemTag.classList.add("roadmap-tag", "primary"); // ← add "primary" for styling
        roadmapItemTag.textContent = tags[0];

        // Node — sibling of content, NOT inside it
        const roadmapItemNode = document.createElement('div');
        roadmapItemNode.classList.add("roadmap-node");
        roadmapItemNode.ariaHidden = true;
        roadmapItemNode.innerHTML = `<i class="fas fa-${icon || defaultIcon}"></i>`;

        // Spacer — sibling of content, NOT inside it
        const roadmapItemSpacer = document.createElement('div');
        roadmapItemSpacer.classList.add("roadmap-spacer");

        // Build content card
        roadmapItemContent.append(roadmapItemIcon, roadmapItemHeading, roadmapItemDescription, roadmapItemTag);

        // Attach all three as direct children of roadmap-item
        roadmapItem.append(roadmapItemContent, roadmapItemNode, roadmapItemSpacer);

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
        }, { threshold: 0.1 });

        observer.observe(roadmapItem);

        return roadmapItem;
    }

    async function fetchFeatures() {

        try {

            const response = await fetch("http://localhost:3000/api/feature/ILEARN");

            const { data, success } = await response.json();

            if (success) {
                data.forEach((el) => {
                    const roadmapItem = buildFeatureRoadMapItem(el.featureHeading, el.featureDescription, el.featureTags, el.featureIcon);
                    featureRoadmap.append(roadmapItem);
                })
            }

        } catch (error) {
            throw new Error('Failed to fetch features: ' + error.message);
        }

    }

    fetchFeatures();

});
